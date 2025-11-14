/**
 * @author drodriguezFDR
 * @date 05-30-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Silent login - Sign in from dashboard', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4820690
        this.currentTest.testId = 4820690
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'silent_login', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Logged user goes to sign in page and silent login is not running', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Silent login validation
        await signInPage.navigateToSignInUsingQueryParams('?url=' + productsPage.getDashboardUrl())
        await signInPage.isDisplayed()
        await signInPage.validateContent()

    })
})