/**
 * @author drodriguezFDR
 * @date 07-02-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, kba: { errorCases } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - KBA', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11207137
        this.currentTest.testId = 11207137
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP KBA - Verify profile - Error 400 will redirect to Additional info', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(errorCases.verify400UseKBA.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(errorCases.verify400UseKBA.phone, errorCases.verify400UseKBA.dob)
        await mxpVerifyPage.isDisplayed()
        const mxpAdditionalInfoPage = await mxpVerifyPage.fillOTPAndContinueToAdditionalInfo(errorCases.verify400UseKBA.otp)
        await mxpAdditionalInfoPage.isDisplayed()
    })
})