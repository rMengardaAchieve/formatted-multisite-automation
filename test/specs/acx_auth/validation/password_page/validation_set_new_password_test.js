/**
 * @author drodriguezFDR
 * @date 11-08-2022
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { resetEmailForSetPass } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Reset password validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3268011
        this.currentTest.testId = 3268011
        this.tags = ['Achieve', 'reset_password', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validation - Set new password', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(resetEmailForSetPass)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()

        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        await setPasswordPage.validatePasswordField()
    })
})