/**
 * @author drodriguezFDR
 * @date 01-30-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const ConfirmPassword = require('../../../../../pages/acx_auth/main/reset_password/confirm_reset_password_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../data/acx_auth/data_utils.js')

describe('Sign in - Reset passsword content validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3879840
        this.currentTest.testId = 3879840
        this.tags = ['Achieve', 'signIn', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Reset password email validation', async () => {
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

        const confirmPassPage = new ConfirmPassword(userData.email)
        await confirmPassPage.validateResetPasswordEmailContent(userData.firstName)

    })
})