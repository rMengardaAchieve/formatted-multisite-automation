/**
 * @author drodriguezFDR
 * @date 01-11-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Dashboard - Footer Navigation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3735113
        this.currentTest.testId = 3735113
        this.tags = ['Achieve', 'dashboard', 'dashboard_footer', 'member_dashboard_sanity', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Member Dashboard - Footer navigation test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Login with password account
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithoutSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ar.userWithoutSettlement.pass)
        await productsPage.isDisplayed()

        //Footer validation
        await productsPage.footerSection.validateMemberDashboardFooter()

    })
})