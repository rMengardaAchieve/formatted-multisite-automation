/**
 * @author drodriguezFDR
 * @date 11-17-2023
 */

const allureReporter = require('@wdio/allure-reporter').default
const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const { memberUsers: { ahl } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Auth0 - Universal login visual validation', function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/6459066
        this.currentTest.testId = 6459066
        this.tags = ['Achieve', 'auth0-visual']
        allureReporter.addDescription('ACX-Auth0-UniversalLogin-Visual Validation')
    })

    it('ACX_Auth0 - Visual Test - Universal login', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        await passwordPage.isDisplayed()
        await browser.takeSnapshot('Auth0 - Universal login page')
        await browser.validateSnapshots()
    })
})
