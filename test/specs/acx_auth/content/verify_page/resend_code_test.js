/**
 * @author drodriguezFDR
 * @date 11-08-2022
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../data/acx_auth/data_utils.js')
const { TWO_MIN } = require('../../../../../data/constants/time.js')

describe('Sign In - Passwordless', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3268012
        this.currentTest.testId = 3268012
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Verify resend code behavior', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        let oldOtpCode = await passwordlessPage.getOtpCodeFromEmail()
        let getEmailInfo = await passwordlessPage.getOtpEmailInfo(false)
        await passwordlessPage.deleteMailosaurEmail(getEmailInfo.id)

        //Making login with used OTP
        logger.log('Waiting two minutes until resend code is enabled')
        await browser.pause(TWO_MIN) // New Behavior, Resend code button will be disabled for two minutes
        await passwordlessPage.getNewOtpCode()
        await browser.addStep('Verifying new code is different than previous', oldOtpCode !== await passwordlessPage.getOtpCodeFromEmail())
    })
})