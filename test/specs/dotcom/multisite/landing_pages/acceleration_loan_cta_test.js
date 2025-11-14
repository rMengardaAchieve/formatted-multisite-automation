/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AccelerationLoan = require('../../../../../pages/dotcom/landing_pages/acceleration_loan/acceleration_loan_page.js')

describe('Acceleration Loan Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319597
        this.currentTest.testId = 17319597
        this.tags = ['Achieve', 'Acceleration Loan', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Acceleration Loan Landing Page - CTA Validation', async () => {
        const accelerationLoanPage = new AccelerationLoan()
        await accelerationLoanPage.navigate()
        await accelerationLoanPage.validateCTA()
    })
})