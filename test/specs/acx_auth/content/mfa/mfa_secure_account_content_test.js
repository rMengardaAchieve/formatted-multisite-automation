/**
 * @author drodriguezFDR
 * @date 01-13-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { mfaSecureStepUser } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - MFA Secure Account', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3804324
        this.currentTest.testId = 3804324
        this.tags = ['Achieve', 'auth0mfa', 'auth_validation', 'pending_acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MFA - Secure account content validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(mfaSecureStepUser)
        const secureAccountPage = await passwordPage.doSignInAndGoToSecureStep(globalPass1)
        await secureAccountPage.verifySecureYourAccountContent()

    })
})