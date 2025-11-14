/**
 * @author drodriguezFDR
 * @date 04-05-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MXPOverviewPage = require('../../../../../../../pages/acx_dashboard/mxp/dashboard/pages/overview_page/mxp_overview_page.js')
const { globalPass1, users: { onbardingUserInCreateProfile } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9853685
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-4497'
        this.currentTest.testId = 9853685
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Route guard - MXP user in create-profile cannot access on MXP Overview', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(onbardingUserInCreateProfile.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()

        const mxpOverviewPage = new MXPOverviewPage(onbardingUserInCreateProfile.email)
        await mxpOverviewPage.navigate()
        await browser.pause(1500) //User is getting a flash screen so fast, so setting this wait to not get a false-positive on the next method
        await mxpCreateProfilePage.isDisplayed()
    })
})