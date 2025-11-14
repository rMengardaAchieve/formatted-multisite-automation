/**
 * @author drodriguezFDR
 * @date 04-05-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const DashboardOffersPage = require('../../../../../../pages/acx_dashboard/member_dashboard/offers/offers_page.js')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('Dashboard page Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679783
        this.currentTest.testId = 9679783
        this.tags = ['acx_dashboard', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Onboarded user cannot access to Member Dashboard offers page', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        //Verify redirection from Dashboard homepage
        const offersPage = new DashboardOffersPage(userWithAllOffers.email)
        await offersPage.navigate()
        await browser.pause(1500) //User is getting a flash screen so fast, so setting this wait to not get a false-positive on the next method
        await mxpOverviewPage.isDisplayed()
    })
})