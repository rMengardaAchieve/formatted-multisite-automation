/**
 * @author drodriguezFDR
 * @date 01-15-2024
*/

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { customerWithNotification } = require('../../../../../../data/acx_dashboard/achieve/dashboard_data.js').userSSRInfo
const { userWithSettlement } = require('../../../../../../data/acx_dashboard/achieve/loans_data.js').arLoansData[environmentUtil.getEnvironment()]

describe('Sign In - AR member with password and not MFA', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8543698
        this.currentTest.testId = 8543698
        this.tags = ['Achieve', 'signIn', 'ar', 'member', 'member_dashboard_sanity', 'mobile_regression', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('AR customer validation with settlement and SSR BE validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ar.userWithSettlement.pass)
        await productsPage.isDisplayed()

        //Different products - Cards visibility
        await productsPage.verifyAplMemberCardIsNotVisible()
        await productsPage.verifyAhlMemberCardIsNotVisible()

        //SSR - BE information
        await productsPage.verifyUserInformationOnNextJSData({ loanType: ar.userWithSettlement.loanType, userSSRInfo: customerWithNotification }, userWithSettlement)
    })
})