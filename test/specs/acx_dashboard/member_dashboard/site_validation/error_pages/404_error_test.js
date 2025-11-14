/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const Error404Page = require('../../../../../../pages/acx_dashboard/error/error404_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6223470
        this.currentTest.testId = 6223470
        this.tags = ['Achieve', 'site_validation', 'error_pages', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 404 page - Content validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ahl.user.pass)
        await productsPage.isDisplayed()

        const error404Page = new Error404Page
        await error404Page.navigate()
        await error404Page.isDisplayed()

        //Verifying refresh on verify page
        await error404Page.verifyContent()
        await error404Page.doBackToMemberDashboard()
        await productsPage.isDisplayed()

    })
})