/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationMPNB = require('../../../../../pages/dotcom/landing_pages/debt_consolidation_mpnb/debt_consolidation_mpnb_page.js')

describe('Validate Debt Consolidation MPNB Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319466
        this.currentTest.testId = 17319466
        this.tags = ['Achieve', 'Debt Consolidation MPNB', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation MPNB Landing page - Text Validation', async () => {
        const debtConsolidationMPNBPage = new DebtConsolidationMPNB()
        await debtConsolidationMPNBPage.navigate()
        await debtConsolidationMPNBPage.validateStaticContent()
    })
})