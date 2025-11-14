/**
 * @author drodriguezFDR
 * @date 11-07-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { emailSentForContentValidation } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Email sent (Reset password)', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6362489
        this.currentTest.testId = 6362489
        this.tags = ['Achieve', 'signIn', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Email sent page - Content validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(emailSentForContentValidation)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()
        await confirmResetPass.verifyContent()

        //Verifying Back Btn
        await confirmResetPass.verifyBackBtn()
        await signInPage.isDisplayed()
    })
})