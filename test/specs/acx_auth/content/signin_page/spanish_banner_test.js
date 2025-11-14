/**
 * @author drodriguezFDR
 * @date 03-29-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Sign In - Spanish banner', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4305670
        this.currentTest.testId = 4305670
        this.tags = ['Achieve', 'signIn', 'spanish_banner', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Spanish banner - ', async () => {
        const signInPage = new SignIn()
        await signInPage.navigateToSpanishVersion()

        //Verifying spanish banner
        await signInPage.verifySpanishBanner()
    })
})