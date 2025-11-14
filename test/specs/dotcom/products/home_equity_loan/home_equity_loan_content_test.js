/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const HomeEquityPage = require('../../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Home Equity Loan static content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2311963
        this.currentTest.testId = 2311963
        this.tags = ['Achieve', 'content', 'multitag']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan - Text Content validation', async () => {
        const homeEquityPage = new HomeEquityPage()
        await homeEquityPage.navigate()
        await homeEquityPage.validateStaticContent()
    })
})
