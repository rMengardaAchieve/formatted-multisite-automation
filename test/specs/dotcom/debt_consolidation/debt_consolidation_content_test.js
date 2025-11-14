/**
 * @author mhuang
 * @date 06-09-23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationPage = require('../../../../pages/dotcom/debt_consolidation/debt_consolidation_page')
const { experimentalFlags } = require('../../../../data/dotcom/achieve_data.js')

describe('Debt Consolidation Page - Text Content Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4887003
        this.currentTest.testId = 4887003
        this.tags = ['Achieve', 'Debt Consolidation', 'Text']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation Page - Text Content Validation', async () => {
        const debtConsolidationPage = new DebtConsolidationPage()

        await debtConsolidationPage.navigate(experimentalFlags.control)
        await debtConsolidationPage.validateStaticContent()
    })
})