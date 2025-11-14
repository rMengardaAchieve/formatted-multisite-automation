/**
 * @author mhuang
 * @date 01-10-2024
*/

const DebtPayoffCalculatorPage = require('../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Debt Payoff Calculator Structure Validation', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5616'
        // https://ffn.testrail.io/index.php?/cases/view/8493689
        this.currentTest.testId = 8493689
        this.tags = ['Achieve', 'Debt Payoff Calculator', 'Structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Payoff Calculator - Page Structure Test', async () => {
        const debtPayoffCalculatorPage = new DebtPayoffCalculatorPage()
        await debtPayoffCalculatorPage.navigate()
        await debtPayoffCalculatorPage.isPageDisplayed()
        await debtPayoffCalculatorPage.validatePageStructure(false)
    })
})