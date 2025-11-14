/**
 * @author mhuang
 * @date 01-11-2024
*/

const DebtPayoffCalculatorPage = require('../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Debt Payoff Calculator Page - CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8493710
        this.currentTest.testId = 8493710
        this.tags = ['Achieve', 'Debt Payoff Calculator', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Payoff Calculator Page - CTA Validation', async () => {
        const debtPayoffCalculatorPage = new DebtPayoffCalculatorPage()
        await debtPayoffCalculatorPage.navigate()
        await debtPayoffCalculatorPage.isPageDisplayed()
        await debtPayoffCalculatorPage.validateCTA()
    })
})