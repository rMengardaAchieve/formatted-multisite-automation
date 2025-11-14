/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const Error500Page = require('../../../../../../pages/acx_dashboard/error/error500_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6223471
        this.currentTest.testId = 6223471
        this.tags = ['Achieve', 'site_validation', 'error_pages', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 500 page - Content validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ahl.user.pass)
        await productsPage.isDisplayed()

        const error500Page = new Error500Page
        await error500Page.navigate()
        await error500Page.isDisplayed()

        //Verifying refresh on verify page
        await error500Page.verifyContent()
        await error500Page.doBackToMemberDashboard()
        await productsPage.isDisplayed()

    })
})