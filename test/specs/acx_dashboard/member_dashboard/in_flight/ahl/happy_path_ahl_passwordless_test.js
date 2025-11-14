/**
 * @author drodriguezFDR
 * @date 09-28-2022
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - AHL account with OTP', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2969387
        this.currentTest.testId = 2969387
        this.tags = ['acx_dashboard_stg_sanity', 'ahl', 'passwordless', 'acx_dashboard_prod_sanity', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('In-flight (AHL) - Happy path login using OTP', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login     
        const passwordlessPage = await signInPage.doSignInPasswordless(ahl.passwordlessEmail)
        const pxpReviewInformationPage = await passwordlessPage.fillCodeAndContinueToPxpReviewInformation(await passwordlessPage.getOtpCodeFromEmail())
        await pxpReviewInformationPage.isDisplayed()

    })
})