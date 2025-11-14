/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const PersonalLoans = require('../../../../../pages/dotcom/landing_pages/personal_loans/personal_loans_page.js')

describe('Validate Personal Loans Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319443
        this.currentTest.testId = 17319443
        this.tags = ['Achieve', 'Personal Loans', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Personal Loans Landing page - Text Validation', async () => {
        const personalLoansPage = new PersonalLoans()
        await personalLoansPage.navigate()
        await personalLoansPage.validateStaticContent()
    })
})