/**
 * @author drodriguezFDR
 * @date 12-28-2022
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Dashboard - Logout validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3625298
        this.currentTest.testId = 3625298
        this.tags = ['Achieve', 'dashboard', 'logout', 'acx_dashboard_stg_sanity', 'acx_dash_dev', 'acx_dash_stg', 'acx_dash_prod', 'acx_dashboard_prod_sanity']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('User logout from dashboard', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Login with password account
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithoutSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ar.userWithoutSettlement.pass)
        await productsPage.isDisplayed()

        //Logout
        const publicHomePage = await productsPage.headerSection.doLogout()
        await publicHomePage.isDisplayed()

    })
})