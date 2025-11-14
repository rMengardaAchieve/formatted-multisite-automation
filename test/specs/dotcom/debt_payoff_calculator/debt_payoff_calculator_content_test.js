/**
 * @author mhuang
 * @date 01-10-2024
*/

const DebtPayoffCalculatorPage = require('../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Debt Payoff Calculator Page - Text Content Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8493687
        this.currentTest.testId = 8493687
        this.tags = ['Achieve', 'Debt Payoff Calculator', 'Text']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Payoff Calculator Page - Text Content Validation', async () => {
        const debtPayoffCalculatorPage = new DebtPayoffCalculatorPage()
        await debtPayoffCalculatorPage.navigate()
        await debtPayoffCalculatorPage.validateStaticContent()
    })
})