/**
 * @author mhuang
 * @date 12-12-2023
 */

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeEquityMPPage = require('../../../../../pages/dotcom/products/home_equity/home_equity_mp/home_equity_mp_page')

describe('Validate Home Equity Loan MP Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6867234
        this.currentTest.testId = 6867234
        this.tags = ['Achieve', 'Home Equity Loan MP', 'content', 'multitag']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan MP - Text Content validation', async () => {
        const homeEquityMPPage = new HomeEquityMPPage()
        await homeEquityMPPage.navigate()
        await homeEquityMPPage.validateStaticContent()
    })
})
