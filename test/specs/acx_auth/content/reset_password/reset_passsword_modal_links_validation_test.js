/**
 * @author drodriguezFDR
 * @date 11-08-2022
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { resetEmailForContent } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Reset password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3273354
        this.currentTest.testId = 3273354
        this.tags = ['Achieve', 'signIn', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Content validation - Reset password', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(resetEmailForContent)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        await resetPasswordPage.verifyPageContent()

        //Cancel behavior
        await resetPasswordPage.verifyCancelBtn()
        await passwordPage.isDisplayed() //To comment once Cancel button is not visible
    })
})