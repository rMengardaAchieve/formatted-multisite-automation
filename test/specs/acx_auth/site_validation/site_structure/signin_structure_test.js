/**
 * @author drodriguezFDR
 * @date 08-13-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const SignInPage = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6231336
        this.currentTest.testId = 6231336
        this.tags = ['Achieve', 'site_validation', 'auth_structure', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Structure page - Sign in', async () => {
        const signInPage = new SignInPage
        await signInPage.navigate()

        await signInPage.isDisplayed()
        await signInPage.validatePageStructure()

    })
})