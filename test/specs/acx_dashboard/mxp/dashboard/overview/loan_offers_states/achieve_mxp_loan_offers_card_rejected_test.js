/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { cfosOnlyWithAllOffersRejected } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Dashboard - Overview page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9837445
        this.currentTest.testId = 9837445
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Loan offers card - Rejected state', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(cfosOnlyWithAllOffersRejected.email)
        const mxpDashboardPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpDashboardPage.isDisplayed()

        //Verify loan offer card
        await mxpDashboardPage.loanCheckOutSection.verifyLoanOffersCardInRejectedState()
    })
})