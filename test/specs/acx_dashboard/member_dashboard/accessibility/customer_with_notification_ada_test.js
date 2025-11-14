/**
 * @author drodriguezFDR
 * @date 11-14-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, memberUsers: { apl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('ADA Validation - Member Dashboard', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430438
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430438
        this.tags = ['Achieve', 'dashboard_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Products page - Customer with notification - Accesibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.userWithInflight.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(globalPass1)
        await productsPage.isDisplayed()

        await productsPage.runAccessibilityTest('acx_dashboard_products_with_notification')
    })
})