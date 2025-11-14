/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { verify500InternalError } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10108609
        this.currentTest.testId = 10108609
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Verify profile - 500 internal server error', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(verify500InternalError.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(verify500InternalError.phone, verify500InternalError.dob)
        await mxpVerifyPage.isDisplayed()
        await mxpVerifyPage.fillOTPAndContinue(verify500InternalError.otp)

        //Verify ERROR 500 Modal
        await mxpVerifyPage.error500Modal.validateModalContentForVerifyConfirmProfile()
        await mxpVerifyPage.error500Modal.validateCloseCta()
        await mxpVerifyPage.fillOTPAndContinue(verify500InternalError.otp)
        await mxpVerifyPage.error500Modal.validateGoBack()
        await mxpVerifyPage.isDisplayed()

    })
})