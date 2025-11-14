/**
 * @author mhuang
 * @date 09-28-23
*/

const DebtConsolidation = require('../../../../pages/dotcom/debt_consolidation/debt_consolidation_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Debt Consolidation structure validation', function () {
    this.retries(1) 

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4887004
        this.currentTest.testId = 4887004
        this.tags = ['Achieve', 'Debt Consolidation']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation - Page structure test', async () => {
        const debtConsolidationPage = new DebtConsolidation()
        await debtConsolidationPage.navigate()
        await debtConsolidationPage.validatePageStructure(false)
    })
})