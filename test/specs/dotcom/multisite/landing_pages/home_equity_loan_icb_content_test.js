/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeEquityLoanICB = require('../../../../../pages/dotcom/landing_pages/home_equity_loan_icb/home_equity_loan_icb_page.js')

describe('Validate Home Equity Loan ICB Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319453
        this.currentTest.testId = 17319453
        this.tags = ['Achieve', 'Home Equity Loan ICB', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan ICB Landing page - Text Validation', async () => {
        const homeEquityLoanICBPage = new HomeEquityLoanICB()
        await homeEquityLoanICBPage.navigate()
        await homeEquityLoanICBPage.validateStaticContent()
    })
})