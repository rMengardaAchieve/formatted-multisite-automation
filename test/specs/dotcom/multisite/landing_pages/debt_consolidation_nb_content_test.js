/**
 * @author rmengarda
 * @date 05-19-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtConsolidationNB = require('../../../../../pages/dotcom/landing_pages/debt_consolidation_nb/debt_consolidation_nb_page.js')

describe('Validate Debt Consolidation NB Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319457
        this.currentTest.testId = 17319457
        this.tags = ['Achieve', 'Debt Consolidation NB', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Consolidation NB Landing page - Text Validation', async () => {
        const debtConsolidationNBPage = new DebtConsolidationNB()
        await debtConsolidationNBPage.navigate()
        await debtConsolidationNBPage.pageIsDisplayed()
        await debtConsolidationNBPage.validateStaticContent()
    })
})