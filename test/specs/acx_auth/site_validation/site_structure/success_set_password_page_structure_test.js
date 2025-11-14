/**
 * @author drodriguezFDR
 * @date 02-08-2024
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const authenticationApi = require('../../../../../utils/apis/hub/authentication_api.js')
const utils = require('../../../../../utils/utils.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9009365
        this.currentTest.testId = 9009365
        this.tags = ['Achieve', 'signIn', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Structure page - Success password set page', async () => {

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
        await setPasswordPage.isDisplayed()
        const successResetPage = await setPasswordPage.setNewPassword(newPass)

        await successResetPage.validatePageStructure(false)
    })
})