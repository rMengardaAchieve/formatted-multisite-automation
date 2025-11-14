/**
 * @author drodriguezFDR
 * @date 08-02-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - AHL account with OTP', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5337723
        this.currentTest.testId = 5337723
        this.tags = ['Achieve', 'signIn', 'prospect', 'ahl', 'passwordless', 'pending_acx_auth_dev', 'acx_auth_stg']
        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Silent Login - Inflight user is doing a silent login from dashboard and is not getting a new OTP', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login     
        const passwordlessPage = await signInPage.doSignInPasswordless(ahl.passwordlessEmailForSilentLogin)
        const otpCode = await passwordlessPage.getOtpCodeFromEmail()
        const pxpEligibilityPage = await passwordlessPage.fillCodeAndContinueToPxpEligiblity(otpCode)
        await pxpEligibilityPage.verifyEligibilityForm()

        const currentOtpCode = await passwordlessPage.getOtpCodeFromEmail(false)
        await browser.addStep('Verifying user didn\'t get a new otp on silent login process', otpCode === currentOtpCode)

    })
})