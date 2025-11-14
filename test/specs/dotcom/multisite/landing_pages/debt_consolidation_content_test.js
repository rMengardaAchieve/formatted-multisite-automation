/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidation = require('../../../../../pages/dotcom/landing_pages/debt_consolidation/debt_consolidation_page.js')

describe('Validate Debt Consolidation Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319596
        this.currentTest.testId = 17319596
        this.tags = ['Achieve', 'Debt Consolidation', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation Landing page - Text Validation', async () => {
        const debtConsolidationPage = new DebtConsolidation()
        await debtConsolidationPage.navigate()
        await debtConsolidationPage.validateStaticContent()
    })
})