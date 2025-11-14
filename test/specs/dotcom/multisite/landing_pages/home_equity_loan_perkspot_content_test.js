/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeEquityLoanPerkspot = require('../../../../../pages/dotcom/landing_pages/home_equity_loan_perkspot/home_equity_loan_perkspot_page.js')

describe('Validate Home Equity Loan Perkspot Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319449
        this.currentTest.testId = 17319449
        this.tags = ['Achieve', 'Home Equity Loan Perkspot', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity Loan Perkspot Landing page - Text Validation', async () => {
        const homeEquityLoanPerkspotPage = new HomeEquityLoanPerkspot()
        await homeEquityLoanPerkspotPage.navigate()
        await homeEquityLoanPerkspotPage.validateStaticContent()
    })
})