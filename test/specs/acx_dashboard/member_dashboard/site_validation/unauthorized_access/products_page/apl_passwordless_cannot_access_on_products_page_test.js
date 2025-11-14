/**
 * @author drodriguezFDR
 * @date 12-06-2023
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const DashboardProductsPage = require('../../../../../../../pages/acx_dashboard/member_dashboard/products/products_page.js')
const { inFlightUsers: { apl } } = require('../../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Unauthorized access - APL inflight', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6625007
        this.currentTest.testId = 6625007
        this.tags = ['acx_dashboard', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Unauthorized access - APL inflight cannot go to products page', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(apl.passwordlessEmail2)
        const pxpReviewInfoPage = await passwordlessPage.fillCodeAndContinueToPxpReviewInformation(await passwordlessPage.getOtpCodeFromEmail())
        await pxpReviewInfoPage.isDisplayed()

        //Verifying products page cannot be displayed and user land on offers again
        const productsPage = new DashboardProductsPage(apl.passwordlessEmail2)
        await productsPage.navigate()
        await pxpReviewInfoPage.isDisplayed()
        await productsPage.isNotDisplayed()
    })
})