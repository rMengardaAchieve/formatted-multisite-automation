/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

const HomeEquity = require('../../../../pages/dotcom/products/home_equity/home_equity_page.js')

describe('Validate ADA in Home Equity Loan Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2235701
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
        this.currentTest.testId = 2235701
        this.tags = ['achieve','ada','accessibility']
    })

    it('Home Equity Loan - Accessibility Test', async () => {
        const homeEquityPage = new HomeEquity()
        await homeEquityPage.navigate()
        await homeEquityPage.runAccessibilityTest('home_equity_loan')
    })
})