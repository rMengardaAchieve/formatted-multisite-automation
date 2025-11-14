/**
 * @author drodriguezFDR
 * @date 08-01-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Homepage - Carousels validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2492379
        this.currentTest.testId = 2492379
        this.tags = ['Achieve', 'homepage', 'carousel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Homepage - Carousels test', async () => {
        const homePage = new HomePage()
        await homePage.navigate()
        await homePage.validateCarousels()
    })
})