/**
 * @author drodriguezFDR
 * @date 07-18-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Sign In - Tracking Event validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5203921
        this.currentTest.testId = 5203921
        this.tags = ['Achieve', 'signIn', 'tracking', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Tracking Events - Sign in page', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()
        await browser.setupInterceptor() //No wait needed

        //Verifying wrong login and Not a member link
        await signInPage.validateEHTrackingForPage()

        //Removed additional validation because we cannot check all network requests

    })
})