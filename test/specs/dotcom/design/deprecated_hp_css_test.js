/**
 * @author drodriguezFDR
 * @date 07-11-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Homepage style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2216335
        this.currentTest.testId = 2216335
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Homepage CSS style', async () => {
        const homePage = new HomePage()
        await homePage.navigate()
        await homePage.validateHomePageCssStyle()
    })
})