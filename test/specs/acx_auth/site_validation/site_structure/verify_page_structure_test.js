/**
 * @author drodriguezFDR
 * @date 02-08-2024
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../data/acx_auth/data_utils.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9009367
        this.currentTest.testId = 9009367
        this.tags = ['Achieve', 'signIn', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Structure page - Verify page', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login     
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        await passwordlessPage.isDisplayed()

        await passwordlessPage.validatePageStructure(false)

    })
})