/**
 * @author mhuang
 * @date 11-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AccelerationLoan = require('../../../../pages/dotcom/acceleration_loan/acceleration_loan_page.js')

describe('Validate Acceleration Loan - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6554248
        this.currentTest.testId = 6554248
        this.tags = ['Achieve', 'Acceleration Loan', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Acceleration Loan - CTA Validation', async () => {
        const accelerationLoanPage = new AccelerationLoan()
        await accelerationLoanPage.navigate()
        await accelerationLoanPage.validateCTA()
    })
})