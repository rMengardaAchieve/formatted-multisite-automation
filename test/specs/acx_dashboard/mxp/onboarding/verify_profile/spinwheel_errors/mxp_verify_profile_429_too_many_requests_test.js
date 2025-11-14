/**
 * @author drodriguezFDR
 * @date 04-30-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { verify429TooManyRequests } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10220002
        this.currentTest.testId = 10220002
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Verify profile - 429 Too many requests', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(verify429TooManyRequests.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(verify429TooManyRequests.phone, verify429TooManyRequests.dob)
        await mxpVerifyPage.isDisplayed()

        const cantVerifyPage = await mxpVerifyPage.fillOTPAndContinueToCantVerifyPage(verify429TooManyRequests.otp)
        await cantVerifyPage.isDisplayed()
        const nextFlowPage = await cantVerifyPage.validateCTA()
        await nextFlowPage.isPageDisplayed()

    })
})