/**
 * @author mhuang
 * @date 06-09-23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationPage = require('../../../../pages/dotcom/debt_consolidation/debt_consolidation_page')

describe('Debt Consolidation Page - CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/4887005
        this.currentTest.testId = 4887005
        this.tags = ['Achieve', 'Debt Consolidation', 'CTA', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation Page - CTA Validation', async () => {
        const debtConsolidationPage = new DebtConsolidationPage()

        await debtConsolidationPage.navigate()
        await debtConsolidationPage.pageIsDisplayed()
        await debtConsolidationPage.validateCTA()
    })
})