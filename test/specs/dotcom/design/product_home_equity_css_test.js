/**
 * @author drodriguezFDR
 * @date 07-20-2022
*/

const HomeEquityPage = require('../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Home Equity style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2311964
        this.currentTest.testId = 2311964
        this.tags = ['Achieve', 'Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Home Equity CSS style', async () => {
        const homeEquityPage = new HomeEquityPage()
        await homeEquityPage.navigate()
        await homeEquityPage.validateCssStyle()
    })
})