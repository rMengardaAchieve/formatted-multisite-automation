/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const Error404Page = require('../../../../pages/dotcom/error/error_404_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate 404 Page style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2307870
        this.currentTest.testId = 2307870
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate 404 Page CSS style', async () => {
        const error404Page = new Error404Page()
        await error404Page.navigate()
        await error404Page.validateErrorPageCssStyle()
    })
})