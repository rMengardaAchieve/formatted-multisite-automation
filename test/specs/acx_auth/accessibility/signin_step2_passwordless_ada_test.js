/**
 * @author drodriguezFDR
 * @date 10-28-2022
*/

const SignIn = require('../../../../pages/desktop/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('ADA Validation - SignIn step 2', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430098
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430098
        this.tags = ['Achieve', 'signIn', 'auth_web_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('SignIn Step 2(Passwordless) - Accessibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login     
        const passwordlessPage = await signInPage.doSignInPasswordless(ahl.passwordlessEmail)
        await passwordlessPage.waitForPageToDisplayed()
        await passwordlessPage.runAccessibilityTest('acx_auth_signin_step2_passwordless')
    })
})