/**
 * @author drodriguezFDR
 * @date 01-15-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, memberUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

const { customerWithoutNotification } = require('../../../../../../data/acx_dashboard/achieve/dashboard_data.js').userSSRInfo

describe('Sign In - AHL member with password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4433548
        this.currentTest.testId = 4433548
        this.tags = ['Achieve', 'signIn', 'ahl', 'member', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('AHL customer validation without notification banner and SSR BE validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.userWithInflight.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(globalPass1)
        await productsPage.isDisplayed()

        //SSR - BE information
        await productsPage.verifyUserInformationOnNextJSData({ loanType: ahl.userWithInflight.loanType, userSSRInfo: customerWithoutNotification })

        //Verifying notification
        //await productsPage.verifyAhlNotificationBanner() //We cannot test notification anymore for the new behavior. Need to discuss this with the DEV team

        //Verifying AHL Member Card
        await productsPage.verifyAhlMemberCardContent()

    })
})