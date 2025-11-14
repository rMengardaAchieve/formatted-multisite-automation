/**
 * @author drodriguezFDR
 * @date 04-10-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - AHL member with password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4433549
        this.currentTest.testId = 4433549
        this.tags = ['apl', 'acx_dashboard_stg_sanity', 'acx_dashboard_prod_sanity', 'pending_acx_dash_dev', 'acx_dash_stg', 'acx_dash_prod']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('AHL Member with Inflight application - Redirection to AHL', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProductsUsingSanityCheck(ahl.user.pass)
        await productsPage.isDisplayed()

        //Cards visibility
        await productsPage.verifyAhlMemberCardIsVisible()
        await productsPage.verifyAplMemberCardIsNotVisible()

        const ahlHomePage = await productsPage.verifyAhlMemberCard()
        await ahlHomePage.isDisplayed()
    })
})