/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const PasswordlessStartPage = require('../../../../../pages/acx_auth/main/sign_in/passwordless_start_step_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5405574
        this.currentTest.testId = 5405574
        this.tags = ['Achieve', 'site_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Passwordless start page - Unauthorized access', async () => {
        const passwordlessStartPage = new PasswordlessStartPage
        await passwordlessStartPage.navigate()

        //Verifying refresh on verify page
        await passwordlessStartPage.isErrorModalDisplayed()
        await passwordlessStartPage.verifyErrorContent()
        const signInPage = await passwordlessStartPage.verifyErrorBackBtn()
        await signInPage.isDisplayed()

    })
})