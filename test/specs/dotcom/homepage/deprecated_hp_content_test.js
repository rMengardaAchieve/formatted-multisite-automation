/**
 * @author drodriguezFDR
 * @date 06-27-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Homepage static content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2194837
        this.currentTest.testId = 2194837
        this.tags = ['Achieve', 'content', 'multitag']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Homepage - Text Content validation', async () => {
        const homePage = new HomePage()
        await homePage.navigate()
        await homePage.validateHomePageStaticContent()
    })
})