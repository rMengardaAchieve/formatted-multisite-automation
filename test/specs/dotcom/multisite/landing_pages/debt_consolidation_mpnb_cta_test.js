/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationMPNB = require('../../../../../pages/dotcom/landing_pages/debt_consolidation_mpnb/debt_consolidation_mpnb_page.js')

describe('Debt Consolidation MPNB Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319458
        this.currentTest.testId = 17319458
        this.tags = ['Achieve', 'Debt Consolidation MPNB', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation MPNB Landing Page - CTA Validation', async () => {
        const debtConsolidationMPNBPage = new DebtConsolidationMPNB()
        await debtConsolidationMPNBPage.navigate()
        await debtConsolidationMPNBPage.validateCTA()
    })
})