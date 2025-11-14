/**
 * @author drodriguezFDR
 * @date 12-01-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const authenticationApi = require('../../../../../utils/apis/hub/authentication_api.js')
const utils = require('../../../../../utils/utils.js')

describe('Success password content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6597435
        this.currentTest.testId = 6597435
        this.tags = ['Achieve', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Content validation - Success password set', async () => {
        let newUser = mailosaurService.generateTeamEmail('acx_automation')
        let newPass = utils.getRandomPass()
        logger.log('User email: ' + newUser)
        await authenticationApi.createAuthenticationUserWithPassword({ email: newUser, firstName: 'Mark', lastName: 'Mayerberger' })
        await authenticationApi.forceUserToSetupPassword(newUser)

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const changePasswordPage = await signInPage.doSignInAndGoToCreatePassword(newUser)
        const confirmResetPass = await changePasswordPage.verifyCheckYourEmailStep()

        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        const successResetPage = await setPasswordPage.setNewPassword(newPass)
        await successResetPage.validatePageContent()

    })
})