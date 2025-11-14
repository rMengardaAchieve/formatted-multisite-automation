/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const Error500Page = require('../../../../pages/dotcom/error/error_500_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Error 500 - Structure Test', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5764'
        // https://ffn.testrail.io/index.php?/cases/view/2553485
        this.currentTest.testId = 2553485
        this.tags = ['Achieve', 'error', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 500 - Structure Test', async () => {
        const error500Page = new Error500Page()
        await error500Page.navigate()
        await error500Page.validatePageStructure(false)
    })
})