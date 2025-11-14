/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomeLoans = require('../../../../../pages/dotcom/landing_pages/home_loans/home_loans_page.js')

describe('Validate Home Loans Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319447
        this.currentTest.testId = 17319447
        this.tags = ['Achieve', 'Home Loans', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Loans Landing page - Text Validation', async () => {
        const homeLoansPage = new HomeLoans()
        await homeLoansPage.navigate()
        await homeLoansPage.validateStaticContent()
    })
})