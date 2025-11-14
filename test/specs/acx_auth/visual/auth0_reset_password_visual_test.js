/**
 * @author drodriguezFDR
 * @date 11-17-2023
 */

const allureReporter = require('@wdio/allure-reporter').default
const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const { users: { resetEmail } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Auth0 - Reset password page visual validation', function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/6459065
        this.currentTest.testId = 6459065
        this.tags = ['Achieve', 'auth0-visual']
        allureReporter.addDescription('ACX-Auth0-UniversalLogin-Visual Validation')
    })

    it('ACX_Auth0 - Visual Test - Reset password page', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(resetEmail)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        await browser.takeSnapshot('Auth0 - Reset password page')
        await browser.validateSnapshots()
    })
})
