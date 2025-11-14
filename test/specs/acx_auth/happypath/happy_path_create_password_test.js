/**
 * @author drodriguezFDR
 * @date 07-26-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const authenticationApi = require('../../../../utils/apis/hub/authentication_api.js')
const utils = require('../../../../utils/utils.js')

describe('Create password test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5269193
        this.currentTest.testId = 5269193
        this.tags = ['create_password', 'auth0', 'cross-auth0', 'acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Create Password - User with password required true is forced to setup password if was not set', async () => {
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
        await successResetPage.goBackToSignIn()
        const passwordPage = await signInPage.doSignInWithPassword(newUser)
        const pxpExperimentalPage = await passwordPage.doSignInAndGoToPXPExperimental(newPass)
        await pxpExperimentalPage.isPageDisplayed()

    })
})