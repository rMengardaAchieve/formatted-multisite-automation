/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

const PersonalLoans = require('../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')

describe('Validate ADA in Personal Loans Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2235703
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
        this.currentTest.testId = 2235703
        this.tags = ['achieve','ada','accessibility']
    })

    it('Personal Loans - Accessibility Test', async () => {
        const personalLoansPage = new PersonalLoans()
        await personalLoansPage.navigate()
        await personalLoansPage.runAccessibilityTest('personal_loans')
    })
})