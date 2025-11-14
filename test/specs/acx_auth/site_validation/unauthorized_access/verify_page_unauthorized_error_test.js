/**
 * @author drodriguezFDR
 * @date 07-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../data/acx_auth/data_utils.js')
const SignInPage = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5405591
        this.currentTest.testId = 5405591
        this.tags = ['Achieve', 'site_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Verify page - Unauthorized access on refresh and direct access', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignInPage()
        await signInPage.navigate()

        //Verifying refresh on verify page
        const verifyPage = await signInPage.doSignInPasswordless(userData.email)
        await verifyPage.verifyUnauthorizedErrorModalAfterRefresh()
        await signInPage.isDisplayed()
        
        //Verifying error with direct url to verify page
        await verifyPage.verifyUnauthorizedErrorModalUsingDirectUrl()
        await signInPage.isDisplayed()
      
    })
})