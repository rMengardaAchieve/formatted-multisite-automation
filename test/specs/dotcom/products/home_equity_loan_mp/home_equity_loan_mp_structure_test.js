/**
 * @author mhuang
 * @date 12-12-2023
 */

const HomeEquityMPPage = require('../../../../../pages/dotcom/products/home_equity/home_equity_mp/home_equity_mp_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Home Equity Loan MP - Structure validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6867233
        this.currentTest.testId = 6867233
        this.tags = ['Achieve', 'Home Equity Loan MP', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan MP - Structure test', async () => {
        const homeEquityMPPage = new HomeEquityMPPage()
        await homeEquityMPPage.navigate()
        await homeEquityMPPage.validatePageStructureNoNav()
    })
})
