/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const Error404Page = require('../../../../pages/dotcom/error/error_404_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Error 404 - Validation Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2011525
        this.currentTest.testId = 2011525
        this.tags = ['Achieve','error']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Error 404 - Validation Test', async () => {
        const error404Page = new Error404Page()
        await error404Page.navigate()
        await error404Page.validateErrorPage()
        const homePage = await error404Page.validateReturnToHome()
        await homePage.isDisplayed()
    })
})