/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MXPLoanOffersPage = require('../../../../../../../pages/acx_dashboard/mxp/dashboard/pages/loan_offers_page/mxp_loan_offers_page.js')
const { globalPass1, users: { cfosOnlyWithAllOffersRejected } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Dashboard - Loan offer page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9837417
        this.currentTest.testId = 9837417
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Thankyou page without AR offer', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(cfosOnlyWithAllOffersRejected.email)
        const mxpDashboardPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpDashboardPage.isDisplayed()

        const mxpLoanOffersPage = new MXPLoanOffersPage(cfosOnlyWithAllOffersRejected.email)
        await mxpLoanOffersPage.navigate()
        await mxpLoanOffersPage.thankyouPage.isDisplayed()
        await mxpLoanOffersPage.thankyouPage.validateContent(cfosOnlyWithAllOffersRejected.firstname, false)
        await mxpLoanOffersPage.thankyouPage.doBackToDashboard()
        await mxpDashboardPage.isDisplayed()
    })
})