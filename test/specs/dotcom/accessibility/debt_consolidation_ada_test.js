/**
 * @author mhuang
 * @date 12-21-2023
*/

const DebtConsolidationPage = require('../../../../pages/dotcom/debt_consolidation/debt_consolidation_page.js')

describe('Validate ADA in Debt Consolidation Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280519
        this.currentTest.testId = 8280519
        this.tags = ['achieve','ada','accessibility']
    })

    it('Debt Consolidation Page - Accessibility Test', async () => {
        const debtConsolidationPage = new DebtConsolidationPage()
        await debtConsolidationPage.navigate()
        await debtConsolidationPage.runAccessibilityTest('debt_consolidation')
    })
})