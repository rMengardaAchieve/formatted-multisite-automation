/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeEquityLoanMoney = require('../../../../../pages/dotcom/landing_pages/home_equity_loan_money/home_equity_loan_money_page.js')

describe('Validate Home Equity Loan Money Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319451
        this.currentTest.testId = 17319451
        this.tags = ['Achieve', 'Home Equity Loan Money', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan Money Landing page - Text Validation', async () => {
        const homeEquityLoanMoneyPage = new HomeEquityLoanMoney()
        await homeEquityLoanMoneyPage.navigate()
        await homeEquityLoanMoneyPage.validateStaticContent()
    })
})