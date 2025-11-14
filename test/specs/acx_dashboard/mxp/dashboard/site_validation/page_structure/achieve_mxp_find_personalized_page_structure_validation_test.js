/**
 * @author drodriguezFDR
 * @date 05-09-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userForLoanCheckoutCase } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Account details page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10849749
        this.currentTest.testId = 10849749
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - Find personalized page structure', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userForLoanCheckoutCase.email)
        const mxpDashboardPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpDashboardPage.isDisplayed()

        //Verify loan offer card
        await mxpDashboardPage.loanCheckOutSection.isDisplayed()
        const mxpFindPersonalizedPage = await mxpDashboardPage.loanCheckOutSection.verifyLoanOffersCardInCheckoutState()
        await mxpFindPersonalizedPage.isDisplayed()

        //Page validation
        await mxpFindPersonalizedPage.validatePageStructure(false)

    })
})