/**
 * @author drodriguezFDR
 * @date 02-03-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { customerWithNotification } = require('../../../../../../data/acx_dashboard/achieve/dashboard_data.js').userSSRInfo

describe('Dashboard - APL Member', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3891874
        this.currentTest.testId = 3891874
        this.tags = ['Achieve', 'dashboard_content', 'apl', 'member', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('APL customer validation without notification banner and SSR BE validation ', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()
        await productsPage.verifyWelcomeBanner(apl.user.firstname)

        //SSR - BE information
        await productsPage.verifyUserInformationOnNextJSData({ loanType: apl.userWithInflight.loanType, userSSRInfo: customerWithNotification })

        await productsPage.notificationBannerSection.isNotDisplayed()
        await productsPage.verifyAplMemberCardContent()

    })
})