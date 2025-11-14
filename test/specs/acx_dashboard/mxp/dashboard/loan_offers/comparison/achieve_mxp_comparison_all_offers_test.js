/**
 * @author drodriguezFDR
 * @date 04-16-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Dashboard - Loan offer page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10026963
        this.currentTest.testId = 10026963
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Loan offer - Comparison between all cards (CFOS-APL-AHL)', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo(userWithAllOffers.offers)
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        const loanOffersPage = await mxpOverviewPage.loanCheckOutSection.goToOffersPage()
        await loanOffersPage.comparisonOfferSection.isDisplayed()
        await loanOffersPage.comparisonOfferSection.verifyComparisonCards(userData.cfosDataBasedSpinwheel, userData.loanOffers, { hasAplOffer: true, hasAhlOffer: true })

    })
})