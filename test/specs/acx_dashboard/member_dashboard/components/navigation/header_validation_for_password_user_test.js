/**
 * @author drodriguezFDR
 * @date 10-23-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Dashboard - Header Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6181775
        this.currentTest.testId = 6181775
        this.tags = ['Achieve', 'dashboard', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Header menu validation for password user', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Login with password account
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ahl.user.pass)
        await productsPage.isDisplayed()

        //Header validation
        await productsPage.headerSection.validateHeaderContentForPasswordUsers(ahl.user.firstname)

    })
})