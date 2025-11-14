/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const Error500Page = require('../../../../pages/dotcom/error/error_500_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate 500 Page style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2307869
        this.currentTest.testId = 2307869
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate 500 Page CSS style', async () => {
        const error500Page = new Error500Page()
        await error500Page.navigate()
        await error500Page.validateErrorPageCssStyle()
    })
})