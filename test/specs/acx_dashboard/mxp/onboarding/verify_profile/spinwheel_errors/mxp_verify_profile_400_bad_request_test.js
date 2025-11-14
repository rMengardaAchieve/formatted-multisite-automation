/**
 * @author drodriguezFDR
 * @date 04-30-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { verify400BadRequest } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10220001
        this.currentTest.testId = 10220001
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Verify profile - 400 bad request', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(verify400BadRequest.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(verify400BadRequest.phone, verify400BadRequest.dob)
        await mxpVerifyPage.isDisplayed()

        const cantVerifyPage = await mxpVerifyPage.fillOTPAndContinueToCantVerifyPage(verify400BadRequest.otp) //cant verify
        await cantVerifyPage.isDisplayed()
        const nextFlowPage = await cantVerifyPage.validateCTA()
        await nextFlowPage.isPageDisplayed()

    })
})