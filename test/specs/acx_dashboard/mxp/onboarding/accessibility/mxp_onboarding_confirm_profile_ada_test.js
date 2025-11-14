/**
 * @author drodriguezFDR
 * @date 12-17-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { onbardingUserInConfirmProfile } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('ADA Validation - MXP Onboarding', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/14182258
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 14182258
        this.tags = ['Achieve', 'mxp_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding - Confirm profile page - Accesibility test', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(onbardingUserInConfirmProfile.email)
        const mxpConfirmProfilePage = await passwordPage.doSignInAndGoToMXPConfirmProfile(globalPass1)
        await mxpConfirmProfilePage.isDisplayed()

        await mxpConfirmProfilePage.runAccessibilityTest('mxp_confirm_profile_page')
    })
})