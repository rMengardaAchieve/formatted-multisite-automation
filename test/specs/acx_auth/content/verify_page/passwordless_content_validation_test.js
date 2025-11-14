/**
 * @author drodriguezFDR
 * @date 10-28-2022
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../data/acx_auth/data_utils.js')

describe('Sign In - Content validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3208763
        this.currentTest.testId = 3208763
        this.tags = ['Achieve', 'signIn', 'lendage', 'passwordless', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Content validation - Sign In (Step 2 - Passwordless)', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login     
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        await passwordlessPage.validateContent()
        await passwordlessPage.verifyBack()
        await signInPage.isDisplayed()
    })
})