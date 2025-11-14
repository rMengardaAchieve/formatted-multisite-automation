/**
 * @author drodriguezFDR
 * @date 02-08-2024
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { users } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9009363
        this.currentTest.testId = 9009363
        this.tags = ['Achieve', 'signIn', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Structure page - Confirm reset password page', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Reset password and make new login
        const passwordPage = await signInPage.doSignInWithPassword(users.changePassEmail)

        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()

        await confirmResetPass.validatePageStructure(false)
    })
})