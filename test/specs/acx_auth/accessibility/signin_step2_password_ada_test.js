/**
 * @author drodriguezFDR
 * @date 10-28-2022
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('ADA Validation - SignIn step 2', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430097
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430097
        this.tags = ['Achieve', 'signIn', 'auth_web_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('SignIn Step 2(Password) - Accessibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.userEmail)
        await passwordPage.isDisplayed()
        await passwordPage.runAccessibilityTest('acx_auth_signin_step2_password')

    })
})