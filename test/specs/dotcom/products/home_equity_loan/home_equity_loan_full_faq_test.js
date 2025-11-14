/**
 * @author mhuang
 * @date 12-20-2022
 */

const HomeEquityFullFaqPage = require('../../../../../pages/dotcom/products/home_equity/full_faq/home_equity_full_faq_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Home Equity Full Faq - Content validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311960
        this.currentTest.testId = 3311960
        this.tags = ['Achieve', 'Full Faq', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Full Faq - Content test', async () => {
        const homeEquityFullFaqPage = new HomeEquityFullFaqPage()
        await homeEquityFullFaqPage.navigate()
        await homeEquityFullFaqPage.validateStaticContent()
    })
})
