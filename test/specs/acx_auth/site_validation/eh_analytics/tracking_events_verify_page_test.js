/**
 * @author drodriguezFDR
 * @date 07-20-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { apl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Tracking Event validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5203922
        this.currentTest.testId = 5203922
        this.tags = ['Achieve', 'signIn', 'tracking', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Tracking Events - Verify page (OTP)', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()
        await browser.setupInterceptor()

        //Verifying wrong login and Not a member link
        const passwordlessPage = await signInPage.doSignInPasswordless(apl.passwordlessEmailForTracking)
        await passwordlessPage.isDisplayed()
        await passwordlessPage.validateTrackingEvents(apl.passwordlessEmailForTracking)

    })
})