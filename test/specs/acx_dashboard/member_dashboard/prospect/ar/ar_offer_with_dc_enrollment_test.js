/**
 * @author drodriguezFDR
 * @date 10-24-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Prospect user with AR offer', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6206775
        this.currentTest.testId = 6206775
        this.tags = ['Achieve', 'signIn', 'prospect', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Prospect user - AR offer with DC_ENROLLMENT validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(ar.passwordlessEmailWithDCEnrollment)
        const pxpReviewInfoPage = await passwordlessPage.fillCodeAndContinueToPxpReviewInformation(await passwordlessPage.getOtpCodeFromEmail())
        await pxpReviewInfoPage.isDisplayed()

    })
})