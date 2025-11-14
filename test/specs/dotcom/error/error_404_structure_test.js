/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const Error404Page = require('../../../../pages/dotcom/error/error_404_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Error 404 - Structure Test', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5764'
        // https://ffn.testrail.io/index.php?/cases/view/2553484
        this.currentTest.testId = 2553484
        this.tags = ['Achieve', 'error', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 404 - Structure Test', async () => {
        const error404Page = new Error404Page()
        await error404Page.navigate()
        await error404Page.validatePageStructure(false)
    })
})