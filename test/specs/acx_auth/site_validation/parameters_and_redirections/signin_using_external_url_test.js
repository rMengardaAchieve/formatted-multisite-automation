/**
 * @author drodriguezFDR
 * @date 08-13-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, memberUsers: { ahl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign in redirection', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5423599
        this.currentTest.testId = 5423599
        this.tags = ['Achieve', 'signIn', 'pending_acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('User land on dashboard if url parameter is not an achieve domain', async () => {
        const externalUrl = '?url=https://www.google.com.ar'

        const signInPage = new SignIn()
        const passwordPage = await signInPage.doSignInWithPasswordUsingQueryParam(externalUrl, ahl.userWithInflight.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(globalPass1)

        //User should go to Member Dashboard because google is not an internal ULR
        await productsPage.isDisplayed()
        //Cards visibility
        await productsPage.verifyAhlMemberCardIsVisible()
        await productsPage.verifyAplMemberCardIsNotVisible()

    })
})