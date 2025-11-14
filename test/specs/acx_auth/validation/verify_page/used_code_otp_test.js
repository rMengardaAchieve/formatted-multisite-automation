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
        // https://ffn.testrail.io/index.php?/cases/view/3267975
        this.currentTest.testId = 3267975
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validation - Used OTP code', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        let otpCode = await passwordlessPage.getOtpCodeFromEmail()
        const pxpExperimentalPage = await passwordlessPage.fillCodeAndContinueToPxpExperimental(otpCode)

        //Verifying user was logged
        await pxpExperimentalPage.isPageDisplayed()

        //Deleting cookies
        await browser.deleteCookies()

        //Session reset
        await signInPage.navigate()

        //Making login with used OTP
        await signInPage.doSignInPasswordless(userData.email)
        await passwordlessPage.validateInvalidOTPCode(otpCode)
    })
})