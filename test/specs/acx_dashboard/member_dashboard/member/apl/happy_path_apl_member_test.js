/**
 * @author drodriguezFDR
 * @date 12-22-2022
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - APL member with password and not MFA', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3581271
        this.currentTest.testId = 3581271
        this.tags = ['apl', 'acx_dashboard_stg_sanity', 'acx_dashboard_prod_sanity', 'cds', 'cross-consumer-data-storage', 'profile', 'auth0', 'cross-auth0', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Member (APL) - Happy path login using Password without MFA', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Cards visibility
        await productsPage.verifyAplMemberCardIsVisible()
        await productsPage.verifyAhlMemberCardIsNotVisible()

        const personalLoanPage = await productsPage.verifyAplMemberCardContent()
        await personalLoanPage.verifyUserHasLoggedIn()

    })
})