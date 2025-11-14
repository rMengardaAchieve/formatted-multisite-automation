/**
 * @author drodriguezFDR
 * @date 11-15-2024
*/

const { getTradelinesData } = require('../../../../../../data/acx_dashboard/shared_dashboard_data.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { cfosOnlyWithAllOffersRejected } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Account details page', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/13420338
        this.currentTest.testId = 13420338
        this.tags = ['MXP', 'acx_mxp_stg', 'mxp_prod_sanity', 'acx_dashboard_prod_sanity', 'acx_dashboard_stg_sanity']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Account detail - Personal loan tradeline', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(cfosOnlyWithAllOffersRejected.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(cfosOnlyWithAllOffersRejected.pass)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.highInterestSection.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo()
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        const accountDetailsPage = await mxpOverviewPage.highInterestSection.goToRandomNonCCTradeline(userData.spinwheelData.overviewData.openedDebtData.openedPersonalLoans, getTradelinesData().byTitle.personalLoan, getTradelinesData().byId.personalLoan)
        await accountDetailsPage.isDisplayed()
        await accountDetailsPage.verifyGenericTradelineContent(getTradelinesData().byType.personalLoan)

    })
})