/**
 * @author drodriguezFDR
 * @date 11-07-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { resetEmailForContent, resetEmailForContent2 } } = require('../../../../../data/acx_auth/login_data.js').getUsers()
const utils = require('../../../../../utils/utils.js')

describe('Sign In - Reset password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6362301
        this.currentTest.testId = 6362301
        this.tags = ['Achieve', 'signIn', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Verify user is able to change reset password email from reset password page', async () => {
        let newPass = utils.getRandomPass()
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(resetEmailForContent)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.changeEmailAndContinue(resetEmailForContent2)
        await confirmResetPass.isDisplayed()

        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        const successResetPage = await setPasswordPage.setNewPassword(newPass)
        await successResetPage.goBackToSignIn()
        await signInPage.doSignInWithPassword(resetEmailForContent2)
        await passwordPage.setEmail(resetEmailForContent2) //Updating instanced email to a new one
        const pxpReviewPage = await passwordPage.doSignInAndGoToPXPReview(newPass)
        await pxpReviewPage.isDisplayed()
    })
})