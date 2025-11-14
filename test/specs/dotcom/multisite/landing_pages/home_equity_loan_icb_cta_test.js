/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeEquityLoanICB = require('../../../../../pages/dotcom/landing_pages/home_equity_loan_icb/home_equity_loan_icb_page.js')

describe('Home Equity Loan ICB Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/17319452
        this.currentTest.testId = 17319452
        this.tags = ['Achieve', 'Home Equity Loan ICB', 'CTA', 'Landing Page', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan ICB Landing Page - CTA Validation', async () => {
        const homeEquityLoanICBPage = new HomeEquityLoanICB()
        await homeEquityLoanICBPage.navigate()
        await homeEquityLoanICBPage.validateCTA()
    })
})