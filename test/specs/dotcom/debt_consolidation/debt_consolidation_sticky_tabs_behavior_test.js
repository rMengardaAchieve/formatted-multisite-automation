/**
 * @author mhuang
 * @date 10-31-23
*/

const DebtConsolidation = require('../../../../pages/dotcom/debt_consolidation/debt_consolidation_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Debt Consolidation Sticky Tabs Behavior', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6288931
        this.currentTest.testId = 6288931
        this.tags = ['Achieve', 'Debt Consolidation', 'Sticky Tabs', 'Mobile']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation - Stick Tabs Behavior Validation Test', async () => {
        const debtConsolidationPage = new DebtConsolidation()
        await debtConsolidationPage.navigate()
        await debtConsolidationPage.validateStickyTabs()
    })
})