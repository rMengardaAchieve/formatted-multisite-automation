/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationMP = require('../../../../../pages/dotcom/landing_pages/debt_consolidation_mp/debt_consolidation_mp_page.js')

describe('Debt Consolidation MP Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319593
        this.currentTest.testId = 17319593
        this.tags = ['Achieve', 'Debt Consolidation MP', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt v Landing Page - CTA Validation', async () => {
        const debtConsolidationMPPage = new DebtConsolidationMP()
        await debtConsolidationMPPage.navigate()
        await debtConsolidationMPPage.validateCTA()
    })
})