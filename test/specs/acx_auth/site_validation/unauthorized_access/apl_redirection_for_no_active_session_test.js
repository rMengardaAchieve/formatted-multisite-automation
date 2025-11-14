/**
 * @author drodriguezFDR
 * @date 03-29-2023
*/

const AplDashboardPage = require('../../../../../pages/external_sites/apl_dashboard/apl_dashboard_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Sign In - Redirection from APL for no session', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4305744
        this.currentTest.testId = 4305744
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'acx_auth_dev', 'acx_auth_stg']
        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Verify user landed on Sign in page for no active session', async () => {
        const aplDashboardPage = new AplDashboardPage()
        const signInPage = await aplDashboardPage.navigateToDashboardWithoutActiveSession()
        await signInPage.isDisplayed()
    })
})