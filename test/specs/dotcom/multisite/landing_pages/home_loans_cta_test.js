/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeLoans = require('../../../../../pages/dotcom/landing_pages/home_loans/home_loans_page.js')

describe('Home Loans Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319446
        this.currentTest.testId = 17319446
        this.tags = ['Achieve', 'Home Loans', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Loans Landing Page - CTA Validation', async () => {
        const homeLoansPage = new HomeLoans()
        await homeLoansPage.navigate()
        await homeLoansPage.validateCTA()
    })
})