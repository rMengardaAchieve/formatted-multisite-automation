/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { verify400NoPendingConnection } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10108607
        this.currentTest.testId = 10108607
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Verify profile - 400 user has no pending connection', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(verify400NoPendingConnection.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(verify400NoPendingConnection.phone, verify400NoPendingConnection.dob)
        await mxpVerifyPage.isDisplayed()

        const cantVerifyPage = await mxpVerifyPage.fillOTPAndContinueToCantVerifyPage(verify400NoPendingConnection.otp) //cant verify
        await cantVerifyPage.isDisplayed()
        const growthExperimentalPage = await cantVerifyPage.validateCTARedirectionToGrowth()
        await growthExperimentalPage.isPageDisplayed()

    })
})