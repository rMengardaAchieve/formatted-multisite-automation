/**
 * @author drodriguezFDR
 * @date 12-06-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const DashboardHomePage = require('../../../../../../pages/acx_dashboard/homepage/dashboard_home_page.js')
const { memberUsers: { apl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Dashboard page Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6640339
        this.currentTest.testId = 6640339
        this.tags = ['acx_dashboard', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Customer user went to dashboard homepage and is redirected to offers page', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Verify redirection from Dashboard homepage
        const dashboardPage = new DashboardHomePage(apl.user.email)
        await dashboardPage.navigate()
        await productsPage.isDisplayed()
    })
})