/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

const DebtPayoffCalculatorPage = require('../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_page.js')
const { runAdaTest } = require('./base_test/ada_base_test.js')

describe('Validate ADA in Debt Payoff Calculator Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/16286012
        this.currentTest.testId = 16286012
        this.tags = ['achieve', 'ada', 'accessibility']
    })

    it('Debt Payoff Calculator Page - Accessibility Test', async () => {
        await runAdaTest(DebtPayoffCalculatorPage, 'debt_payoff_calculator_page')

    })
})