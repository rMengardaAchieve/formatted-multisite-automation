/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationMP = require('../../../../../pages/dotcom/landing_pages/debt_consolidation_mp/debt_consolidation_mp_page.js')

describe('Validate Debt Consolidation MP Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319594
        this.currentTest.testId = 17319594
        this.tags = ['Achieve', 'Debt Consolidation MP', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation MP Landing page - Text Validation', async () => {
        const debtConsolidationMPPage = new DebtConsolidationMP()
        await debtConsolidationMPPage.navigate()
        await debtConsolidationMPPage.validateStaticContent()
    })
})