/**
 * @author mhuang
 * @date 12-21-2023
*/

const AccelerationLoan = require('../../../../pages/dotcom/acceleration_loan/acceleration_loan_page.js')

describe('Validate ADA in Acceleration Loan', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280044
        this.currentTest.testId = 8280044
        this.tags = ['achieve','ada','accessibility']
    })

    it('Acceleration Loan - Accessibility Test', async () => {
        const accelerationLoanPage = new AccelerationLoan()
        await accelerationLoanPage.navigate()
        await accelerationLoanPage.runAccessibilityTest('acceleration_loan')
    })
})