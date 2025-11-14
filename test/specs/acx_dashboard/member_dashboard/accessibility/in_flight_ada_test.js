/**
 * @author drodriguezFDR
 * @date 11-14-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass2, inFlightUsers: { ahl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('ADA Validation - Member Dashboard', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430440
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430440
        this.tags = ['Achieve', 'dashboard_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Offers page - Inflight application - Accesibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.userEmail)
        const productsPage = await passwordPage.doSignInAndGoToProductsUsingSanityCheck(globalPass2, false, true)
        await productsPage.isDisplayed()

        await productsPage.runAccessibilityTest('acx_dashboard_inflight_application')
    })
})