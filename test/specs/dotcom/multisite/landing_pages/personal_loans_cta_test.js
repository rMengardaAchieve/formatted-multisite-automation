/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const PersonalLoans = require('../../../../../pages/dotcom/landing_pages/personal_loans/personal_loans_page.js')

describe('Personal Loans Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319442
        this.currentTest.testId = 17319442
        this.tags = ['Achieve', 'Personal Loans', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Personal Loans Landing Page - CTA Validation', async () => {
        const personalLoansPage = new PersonalLoans()
        await personalLoansPage.navigate()
        await personalLoansPage.validateCTA()
    })
})