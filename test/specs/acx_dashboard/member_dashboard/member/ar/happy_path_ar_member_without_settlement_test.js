/**
 * @author drodriguezFDR
 * @date 10-11-2023
*/

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { userWithoutSettlement } = require('../../../../../../data/acx_dashboard/achieve/loans_data.js').arLoansData[environmentUtil.getEnvironment()]

describe('Sign In - AR member with password and not MFA', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6018127
        this.currentTest.testId = 6018127
        this.tags = ['Achieve', 'ar', 'acx_dashboard_stg_sanity', 'acx_dashboard_prod_sanity', 'cds', 'cross-consumer-data-storage', 'productInteraction', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('AR Customer login without settlement (Happy Path)', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithoutSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProductsUsingSanityCheck(ar.userWithoutSettlement.pass)
        await productsPage.isDisplayed()

        //Different products - Cards visibility
        await productsPage.verifyAplMemberCardIsNotVisible()
        await productsPage.verifyAhlMemberCardIsNotVisible()

        //Verify Settlement notification
        await productsPage.verifyArSettlementNotificationBannerIsNotVisible()

        //AR card visibility
        const arDashboardPage = await productsPage.verifyArMemberCardContent(userWithoutSettlement)
        await arDashboardPage.verifyUserHasLoggedIn()
        await arDashboardPage.goBackToMemberDashboard()
        await productsPage.isDisplayed()
    })
})