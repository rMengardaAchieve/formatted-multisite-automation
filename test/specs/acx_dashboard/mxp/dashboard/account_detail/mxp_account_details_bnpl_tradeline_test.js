/**
 * @author drodriguezFDR
 * @date 11-20-2024
*/

const { getTradelinesData } = require('../../../../../../data/acx_dashboard/shared_dashboard_data.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithBNPL } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Account details page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/13479777
        this.currentTest.testId = 13479777
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Account detail - BNPL tradeline', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithBNPL.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.highInterestSection.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo()
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        logger.log(userData)
        const accountDetailsPage = await mxpOverviewPage.highInterestSection.goToRandomNonCCTradeline(userData.spinwheelData.overviewData.openedDebtData.openedBnplLoans, getTradelinesData().byTitle.bnpl, getTradelinesData().byId.personalLoan) //BNPL use personal loan id
        await accountDetailsPage.isDisplayed()
        await accountDetailsPage.verifyGenericTradelineContent(getTradelinesData().byType.personalLoan) // BNPL is a Personal loan type

    })
})