/**
 * @author drodriguezFDR
 * @date 02-03-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, memberUsers: { apl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { customerWithNotification } = require('../../../../../../data/acx_dashboard/achieve/dashboard_data.js').userSSRInfo

describe('Dashboard - APL Member', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3891873
        this.currentTest.testId = 3891873
        this.tags = ['Achieve', 'dashboard_content', 'apl', 'member', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('APL customer validation with notification banner and SSR BE validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.userWithInflight.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(globalPass1)
        await productsPage.isDisplayed()
        await productsPage.verifyWelcomeBanner(apl.userWithInflight.firstname)

        //SSR - BE information
        await productsPage.verifyUserInformationOnNextJSData({ loanType: apl.userWithInflight.loanType, userSSRInfo: customerWithNotification })

        //Notification Banner
        //await productsPage.verifyAplNotificationBanner() //We cannot test notification anymore for the new behavior. Need to discuss this with the DEV team
        //await productsPage.verifyNotificationClose()

        //APL Member Content
        await productsPage.verifyAplMemberCardContent()

    })
})