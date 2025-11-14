/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const PersonalLoansPage = require('../../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Personal Loans - CTA validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2443593
        this.currentTest.testId = 2443593
        this.tags = ['Achieve', 'cta']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Personal Loans - CTA validation', async () => {
        const personalLoansPage = new PersonalLoansPage()
        await personalLoansPage.navigate()
        await personalLoansPage.validatePageCTA()
    })
})
