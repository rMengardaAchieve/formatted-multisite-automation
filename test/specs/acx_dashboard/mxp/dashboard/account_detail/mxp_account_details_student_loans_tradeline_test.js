/**
 * @author drodriguezFDR
 * @date 11-20-2024
*/

const { getTradelinesData } = require('../../../../../../data/acx_dashboard/shared_dashboard_data.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Account details page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/13479785
        this.currentTest.testId = 13479785
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Account detail - Student loan tradeline', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.highInterestSection.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo(userWithAllOffers.offers)
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        const accountDetailsPage = await mxpOverviewPage.highInterestSection.goToRandomNonCCTradeline(userData.spinwheelData.overviewData.openedDebtData.openedStudentLoans, getTradelinesData().byTitle.studenLoan, getTradelinesData().byId.studenLoan)
        await accountDetailsPage.isDisplayed()
        await accountDetailsPage.verifyGenericTradelineContent(getTradelinesData().byType.studenLoan)

    })
})