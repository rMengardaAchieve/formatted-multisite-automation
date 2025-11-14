/**
 * @author drodriguezFDR
 * @date 04-10-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { cfosOnlyWithAllOffersRejected } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Onboarding page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9966739
        this.currentTest.testId = 9966739
        this.tags = ['MXP', 'acx_mxp_stg', 'mxp_prod_sanity', 'acx_dashboard_prod_sanity', 'acx_dashboard_stg_sanity']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - Verifying Future debt payments section without AR offer', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(cfosOnlyWithAllOffersRejected.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(cfosOnlyWithAllOffersRejected.pass)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.setCreditAndLoanInfo()

        let userData = await mxpOverviewPage.getCreditAndLoanInfo()
        await mxpOverviewPage.debtGraphSection.isDisplayedWithoutAROffer()
        await mxpOverviewPage.debtGraphSection.validateSectionContent(userData.cfosDataBasedSpinwheel, null)

        //Validating links
        await mxpOverviewPage.debtGraphSection.verifyHowAreTheseNumbersLink()

    })
})