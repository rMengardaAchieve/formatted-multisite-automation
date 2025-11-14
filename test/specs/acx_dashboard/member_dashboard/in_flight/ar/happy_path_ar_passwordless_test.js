/**
 * @author drodriguezFDR
 * @date 01-19-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - AR account with OTP', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8601859
        this.currentTest.testId = 8601859
        this.tags = ['Achieve', 'signIn', 'passwordless', 'ar', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('In-Flight (AR) - Happy Path', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(ar.inflight1.email)
        const pxpReviewInformationPage = await passwordlessPage.fillCodeAndContinueToPxpReviewInformation(await passwordlessPage.getOtpCodeFromEmail(true, true))
        await pxpReviewInformationPage.isDisplayed()

    })
})