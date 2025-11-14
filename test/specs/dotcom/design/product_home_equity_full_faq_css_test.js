/**
 * @author mhuang
 * @date 12-21-2022
*/

const HomeEquityFullFaqPage = require('../../../../pages/dotcom/products/home_equity/full_faq/home_equity_full_faq_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Home Equity Full FAQ style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311961
        this.currentTest.testId = 3311961
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Home Equity Full FAQ CSS style', async () => {
        const homeEquityFullFaqPage = new HomeEquityFullFaqPage()
        await homeEquityFullFaqPage.navigate()
        await homeEquityFullFaqPage.validateCssStyle()
    })
})