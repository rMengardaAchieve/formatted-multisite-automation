/**
 * @author drodriguezFDR
 * @date 05-07-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('ADA Validation - MXP Overview', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10329960
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 10329960
        this.tags = ['Achieve', 'mxp_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Dashboard - Loan offers page - Accesibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        //Loan offers page
        const loanOffersPage = await mxpOverviewPage.loanCheckOutSection.goToOffersPage()
        await loanOffersPage.comparisonOfferSection.isDisplayed()

        await mxpOverviewPage.runAccessibilityTest('mxp_loan_offers_page')
    })
})