/**
 * @author drodriguezFDR
 * @date 12-06-2023
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const DashboardOffersPage = require('../../../../../../../pages/acx_dashboard/member_dashboard/offers/offers_page.js')
const { memberUsers: { ahl } } = require('../../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Unauthorized access - AHL customer', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6598509
        this.currentTest.testId = 6598509
        this.tags = ['acx_dashboard', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Unauthorized access - AHL customer cannot go to offers page', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ahl.user.pass)
        await productsPage.isDisplayed()

        //Cards visibility
        await productsPage.verifyAhlMemberCardIsVisible()

        //Verifying offers page cannot be displayed and user land on products again
        const offersPage = new DashboardOffersPage(ahl.user.email)
        await offersPage.navigate()
        await productsPage.isDisplayed()
        await offersPage.isNotDisplayed()
    })
})