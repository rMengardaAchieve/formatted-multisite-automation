/**
 * @author mhuang
 * @date 11-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AccelerationLoan = require('../../../../pages/dotcom/acceleration_loan/acceleration_loan_page')

describe('Acceleration Loan structure validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6554247
        this.currentTest.testId = 6554247
        this.tags = ['Achieve', 'structure', 'Acceleration Loan']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Acceleration Loan - Page structure test', async () => {
        const accelerationLoanPage = new AccelerationLoan()
        await accelerationLoanPage.navigate()
        await accelerationLoanPage.validatePageStructure(false)
    })
})