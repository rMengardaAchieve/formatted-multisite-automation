/**
 * @author drodriguezFDR
 * @date 08-25-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5525110
        this.currentTest.testId = 5525110
        this.tags = ['Achieve', 'signIn', 'apl', 'member', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Unauthorized access - Used state parameter', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const currentUrl = await passwordPage.getCurrentUrl()

        //Doing password step
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Doing logout
        await productsPage.doLogout()

        await signInPage.navigate(currentUrl)
        await signInPage.isDisplayed()

        await signInPage.verifyUserLandsFromULogin()

    })
})