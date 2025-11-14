/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const Error500Page = require('../../../../pages/dotcom/error/error_500_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Error 500 - Validation Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2011524
        this.currentTest.testId = 2011524
        this.tags = ['Achieve','error']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 500 - Validation Test', async () => {
        const error500Page = new Error500Page()
        await error500Page.navigate()
        await error500Page.validateErrorPage()
        const homePage = await error500Page.validateReturnToHome()
        await homePage.isDisplayed()
    })
})