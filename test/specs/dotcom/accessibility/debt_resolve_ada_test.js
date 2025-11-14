/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

const DebtResolve = require('../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')

describe('Validate ADA in Debt Resolve Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2235702
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
        this.currentTest.testId = 2235702
        this.tags = ['achieve','ada','accessibility']
    })

    it('Debt Resolve - Accessibility Test', async () => {
        const debtResolvePage = new DebtResolve()
        await debtResolvePage.navigate()
        await debtResolvePage.runAccessibilityTest('debt_resolve')
    })
})