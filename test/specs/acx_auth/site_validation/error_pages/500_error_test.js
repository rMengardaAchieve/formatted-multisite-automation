/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const Error500Page = require('../../../../../pages/acx_auth/main/error/error500_page.js')

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5405879
        this.currentTest.testId = 5405879
        this.tags = ['Achieve', 'site_validation', 'error_pages', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 500 page - Content validation', async () => {
        const error500Page = new Error500Page
        await error500Page.navigate()

        //Verifying refresh on verify page
        await error500Page.verifyContent()
        const publicHomePage = await error500Page.doBackToAchieve()
        await publicHomePage.isDisplayed(false)

    })
})