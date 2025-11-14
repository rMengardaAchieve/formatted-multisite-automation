/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const PasswordStartPage = require('../../../../../pages/acx_auth/main/sign_in/password_start_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5405573
        this.currentTest.testId = 5405573
        this.tags = ['Achieve', 'site_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Password start page - Unauthorized access', async () => {
        const passwordStartPage = new PasswordStartPage
        await passwordStartPage.navigate()

        //Verifying refresh on verify page
        await passwordStartPage.isErrorModalDisplayed()
        await passwordStartPage.verifyErrorContent()
        const signInPage = await passwordStartPage.verifyErrorBackBtn()
        await signInPage.isDisplayed()

    })
})