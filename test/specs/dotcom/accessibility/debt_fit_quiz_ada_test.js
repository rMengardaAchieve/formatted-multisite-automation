/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

const DebtFitQuizPage = require('../../../../pages/dotcom/debt_fit_quiz/debt_fit_quiz_page.js')
const { runAdaTest } = require('./base_test/ada_base_test.js')

describe('Validate ADA in Debt Fit Quiz Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/16286011
        this.currentTest.testId = 16286011
        this.tags = ['achieve', 'ada', 'accessibility']
    })

    it('Debt Fit Quiz Page - Accessibility Test', async () => {
        await runAdaTest(DebtFitQuizPage, 'debt_fit_quiz_page')
    })
})