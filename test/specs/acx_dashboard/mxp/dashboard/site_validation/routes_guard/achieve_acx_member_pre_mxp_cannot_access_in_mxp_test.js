/**
 * @author drodriguezFDR
 * @date 04-05-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MXPOverviewPage = require('../../../../../../../pages/acx_dashboard/mxp/dashboard/pages/overview_page/mxp_overview_page.js')
const { globalPass1, users: { acxAPLUserPreMxp } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9853683
        this.currentTest.testId = 9853683
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Route guard - Member user that was MXP cannot access in MXP Dashboard', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(acxAPLUserPreMxp.email)
        const memberDashboardPage = await passwordPage.doSignInAndGoToDashboard(globalPass1)
        await memberDashboardPage.isDisplayed()

        const mxpOverviewPage = new MXPOverviewPage(acxAPLUserPreMxp.email)
        await mxpOverviewPage.navigate()
        await browser.pause(1500) //User is getting a flash screen so fast, so setting this wait to not get a false-positive on the next method
        await memberDashboardPage.isDisplayed()
    })
})