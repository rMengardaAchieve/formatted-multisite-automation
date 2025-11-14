/**
 * @author drodriguezFDR
 * @date 12-28-2022
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { users } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const utils = require('../../../../../../utils/utils.js')

describe('Dashboard - Change Password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3618577
        this.currentTest.testId = 3618577
        this.tags = ['change_password', 'auth0', 'cross-auth0', 'acx_dash_dev', 'acx_dash_stg', 'member_dashboard_sanity', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('User change the password from dashboard', async () => {
        let newPass = utils.getRandomPass()
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Reset password and make new login
        const passwordPage = await signInPage.doSignInWithPassword(users.changePassEmail)

        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()

        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        const successResetPage = await setPasswordPage.setNewPassword(newPass)
        await successResetPage.goBackToSignIn()
        await signInPage.doSignInWithPassword(users.changePassEmail)
        const productsPage = await passwordPage.doSignInAndGoToProductsUsingSanityCheck(newPass, true)
        await productsPage.isDisplayed()

        //Changing password
        newPass = utils.getRandomPass()
        await productsPage.headerSection.goToChangePasswordModal()
        const checkEmailPage = await productsPage.changePasswordModal.confirmModal()
        await checkEmailPage.isDisplayed()

        //Going to Set password URL received on user email
        await confirmResetPass.confirmEmailAndGoToUrl()

        //Setting new password
        await setPasswordPage.fillForm(newPass, newPass, true)
        await successResetPage.goBackToSignIn()

        //Making new Login
        await signInPage.navigate()
        await signInPage.doSignInWithPassword(users.changePassEmail)
        await passwordPage.doSignInAndGoToProductsUsingSanityCheck(newPass)
        await productsPage.isDisplayed()

    })
})