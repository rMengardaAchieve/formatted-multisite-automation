/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const HomeEquityPage = require('../../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Home Equity - CTA validation', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/2443591
        this.currentTest.testId = 2443591
        this.tags = ['Achieve', 'cta', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity - CTA test', async () => {
        const homeEquityPage = new HomeEquityPage()
        await homeEquityPage.navigate()
        await homeEquityPage.isDisplayed()
        await homeEquityPage.validatePageCTA()
    })
})
