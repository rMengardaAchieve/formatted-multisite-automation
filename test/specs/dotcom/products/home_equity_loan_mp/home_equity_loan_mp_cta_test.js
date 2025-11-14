/**
 * @author mhuang
 * @date 12-12-2023
 */

const HomeEquityMPPage = require('../../../../../pages/dotcom/products/home_equity/home_equity_mp/home_equity_mp_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Home Equity Loan MP - CTA validation', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6867235
        this.currentTest.testId = 6867235
        this.tags = ['Achieve', 'Home Equity Loan MP', 'cta']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan MP - CTA test', async () => {
        const homeEquityMPPage = new HomeEquityMPPage()
        await homeEquityMPPage.navigate()
        await homeEquityMPPage.validatePageCTA()
    })
})
