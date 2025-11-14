/**
 * @author drodriguezFDR
 * @date 08-20-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { cfosOnlyWithAllOffersRejected } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - How are these numbers calculated page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11943642
        this.currentTest.testId = 11943642
        this.tags = ['MXP', 'acx_mxp_stg', 'mxp_prod_sanity', 'acx_dashboard_prod_sanity', 'acx_dashboard_stg_sanity']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP How are these numbers calculated - Content validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(cfosOnlyWithAllOffersRejected.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(cfosOnlyWithAllOffersRejected.pass)
        await mxpOverviewPage.isDisplayed()
        const howAreTheseNumbersPage = await mxpOverviewPage.barGraphSectionPage.goToHowAreTheseNumbers()
        await howAreTheseNumbersPage.validateContent()

    })
})