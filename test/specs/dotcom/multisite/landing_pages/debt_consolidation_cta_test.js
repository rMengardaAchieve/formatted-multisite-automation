/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidation = require('../../../../../pages/dotcom/landing_pages/debt_consolidation/debt_consolidation_page.js')

describe('Debt Consolidation Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319595
        this.currentTest.testId = 17319595
        this.tags = ['Achieve', 'Debt Consolidation', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt v Landing Page - CTA Validation', async () => {
        const debtConsolidationPage = new DebtConsolidation()
        await debtConsolidationPage.navigate()
        await debtConsolidationPage.validateCTA()
    })
})