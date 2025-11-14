/**
 * @author drodriguezFDR
 * @date 11-08-2022
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../data/acx_auth/data_utils.js')

describe('Sign In - Passwordless Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3267974
        this.currentTest.testId = 3267974
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validation - Expired OTP', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        let prevOtp = await passwordlessPage.getOtpCodeFromEmail()
        logger.log('Waiting 3 minutes to get an expired token') //03-25-2025: Expiration time now is 10 min. We cannot keep this spec running seeing
        //The executor will go to a timeout error
        await browser.pause(180000) //Expiration time wait
        await passwordlessPage.validateInvalidOTPCode(prevOtp)

        //Getting new OTP code
        await passwordlessPage.getNewOtpCode()
        let newOtp = await passwordlessPage.getOtpCodeFromEmail()
        const pxpExperimentalPage = await passwordlessPage.fillCodeAndContinueToPxpExperimental(newOtp)

        //Verifying user was logged
        await pxpExperimentalPage.isPageDisplayed()

    })
})