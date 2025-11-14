/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeEquityLoanMoney = require('../../../../../pages/dotcom/landing_pages/home_equity_loan_money/home_equity_loan_money_page.js')

describe('Home Equity Loan Money Landing Page - CTA Test', function () {
    this.retries(2)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/17319450
        this.currentTest.testId = 17319450
        this.tags = ['Achieve', 'Home Equity Loan Money', 'CTA', 'Landing Page', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan Money Landing Page - CTA Validation', async () => {
        const homeEquityLoanMoneyPage = new HomeEquityLoanMoney()
        await homeEquityLoanMoneyPage.navigate()
        await homeEquityLoanMoneyPage.isDisplayed()
        await homeEquityLoanMoneyPage.validateCTA()
    })
})