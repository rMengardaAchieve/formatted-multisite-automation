/**
 * @author drodriguezFDR
 * @date 11-15-2024
*/

const { getTradelinesData } = require('../../../../../../data/acx_dashboard/shared_dashboard_data.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Account details page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10352410
        this.currentTest.testId = 10352410
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Account detail - Back button is going to the opened accordion tradeline', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.highInterestSection.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo(userWithAllOffers.offers)
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        const accountDetailsPage = await mxpOverviewPage.highInterestSection.goToRandomNonCCTradeline(userData.spinwheelData.overviewData.openedDebtData.openedPersonalLoans, getTradelinesData().byTitle.personalLoan, getTradelinesData().byId.personalLoan)

        await accountDetailsPage.isDisplayed()
        await accountDetailsPage.verifyAccordionCookieExists(getTradelinesData().byClass.personalLoan)
        await accountDetailsPage.backToOverview()
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.highInterestSection.verifyAccordionIsOpened(getTradelinesData().byTitle.personalLoan)

    })
})