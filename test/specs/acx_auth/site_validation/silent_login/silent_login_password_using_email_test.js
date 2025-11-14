/**
 * @author drodriguezFDR
 * @date 05-30-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const DashboardProductsPage = require('../../../../../pages/acx_dashboard/member_dashboard/products/products_page.js')
const { memberUsers: { apl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Password Silent login - Sign in using email and url', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5067979
        this.currentTest.testId = 5067979
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'silent_login', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Non logged Password user went to signin using url and email parameter', async () => {

        const signInPage = new SignIn()
        const productsPage = new DashboardProductsPage()
        const passwordPage = await signInPage.doPasswordSilentLogin(productsPage.getDashboardUrl(), apl.userForSilentLogin.email, apl.userForSilentLogin.ct)

        //Password
        await passwordPage.doSignInAndGoToProducts(apl.userForSilentLogin.pass)
        await productsPage.isDisplayed()

        //Cards visibility
        await productsPage.verifyAplMemberCardIsVisible()

    })
})