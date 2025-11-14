/**
 * @author drodriguezFDR
 * @date 05-09-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Account details page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10849748
        this.currentTest.testId = 10849748
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - Account details page structure', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo(userWithAllOffers.offers)
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        const accountDetailsPage = await mxpOverviewPage.highInterestSection.goToRandomCreditCard(userData.spinwheelData.overviewData.openedDebtData.openedCreditCards)
        await accountDetailsPage.isDisplayed()

        //Page validation
        await accountDetailsPage.validatePageStructure(false)

    })
})