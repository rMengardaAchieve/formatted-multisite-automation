/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { verify409AlreadyConnected } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10108608
        this.currentTest.testId = 10108608
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Verify profile - 409 user already connected', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(verify409AlreadyConnected.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(verify409AlreadyConnected.phone, verify409AlreadyConnected.dob)
        await mxpVerifyPage.isDisplayed()

        const cantVerifyPage = await mxpVerifyPage.fillOTPAndContinueToCantVerifyPage(verify409AlreadyConnected.otp) //cant verify
        await cantVerifyPage.isDisplayed()
        const growthExperimentalPage = await cantVerifyPage.validateCTARedirectionToGrowth()
        await growthExperimentalPage.isPageDisplayed()

    })
})