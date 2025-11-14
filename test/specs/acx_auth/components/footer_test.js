/**
 * @author drodriguezFDR
 * @date 01-12-2022
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Dashboard - Footer validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3742048
        this.currentTest.testId = 3742048
        this.tags = ['Achieve', 'acx_auth', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Signin - Footer validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()
        await signInPage.navigationPage.validateFooter()
        const contactUsPage = await signInPage.navigationPage.goToContactUs()
        await contactUsPage.isDisplayed()
    })
})