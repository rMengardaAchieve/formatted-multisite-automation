/**
 * @author drodriguezFDR
 * @date 10-26-2022
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../../../utils/utils.js')
const { users: { resetEmail } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Happy path - Reset Password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3192033
        this.currentTest.testId = 3192033
        this.tags = ['Achieve', 'reset_password', 'auth_sanity', 'auth0', 'cross-auth0', 'acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Happy path - Reset Password', async () => {

        let newPass = utils.getRandomPass()
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(resetEmail)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()

        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        const successResetPage = await setPasswordPage.setNewPassword(newPass)
        await successResetPage.goBackToSignIn()
        await signInPage.doSignInWithPassword(resetEmail)
        const productsPage = await passwordPage.doSignInAndGoToProductsUsingSanityCheck(newPass, true)
        await productsPage.isDisplayed()
    })
})