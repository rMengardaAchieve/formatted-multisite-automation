/**
 * @author drodriguezFDR
 * @date 04-04-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../data/acx_auth/data_utils.js')

describe('Reset password - Password changed email validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4375552
        this.currentTest.testId = 4375552
        this.tags = ['Achieve', 'signIn', 'acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Reset password - Password Changed email validation', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithPassword()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userData.email)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()

        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        const successResetPage = await setPasswordPage.setNewPassword(userData.newPassword)
        await successResetPage.goBackToSignIn()
        await successResetPage.validatePasswordChangedEmailContent()

    })
})