/**
 * @author drodriguezFDR
 * @date 10-28-2022
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('ADA Validation - SignIn step 1', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430096
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430096
        this.tags = ['Achieve', 'signIn', 'auth_web_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('SignIn Step 1 - Accessibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        await signInPage.runAccessibilityTest('acx_auth_signin')
    })
})