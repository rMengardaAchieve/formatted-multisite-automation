/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { initProfile429 } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10108605
        this.currentTest.testId = 10108605
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Create profile - 429 too many request', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(initProfile429.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const cantVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinueToCantVerifyPage(initProfile429.phone, initProfile429.dob)
        await cantVerifyPage.isDisplayed()
        const nextFlowPage = await cantVerifyPage.validateCTA()
        await nextFlowPage.isPageDisplayed()
    })
})