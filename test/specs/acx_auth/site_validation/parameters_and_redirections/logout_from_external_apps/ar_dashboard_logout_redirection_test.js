/**
 * @author drodriguezFDR
 * @date 12-27-2023
*/

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { userWithoutSettlement } = require('../../../../../..//data/acx_dashboard/achieve/loans_data.js').arLoansData[environmentUtil.getEnvironment()]

describe('Logout - AR portal', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8328289
        this.currentTest.testId = 8328289
        this.tags = ['Achieve', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('AR Portal logout - Verifying logout destination', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithoutSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ar.userWithoutSettlement.pass)
        await productsPage.isDisplayed()

        //AR card visibility
        const arDashboardPage = await productsPage.verifyArMemberCardContent(userWithoutSettlement)
        await arDashboardPage.verifyUserHasLoggedIn()

        //Sign out behavior
        const achieveHomePage = await arDashboardPage.doLogout()
        await achieveHomePage.isDisplayed()

    })
})