/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const logger = require('@ffn/automation-core/utils/wdio/logger')
const FFNDebtConsolidation = require('../../../../../../../../pages/dotcom/landing_pages/ffn/articles/debt_consolidation.js')

describe('Landing Page - Achieve', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17266529
        this.currentTest.testId = 17266529
        this.tags = ['dotcom_landing', 'landing_ffn']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('FFN Debt consolidation - Navigation', async () => {
        const ffnDebtConsolidationPage = new FFNDebtConsolidation()
        await ffnDebtConsolidationPage.navigateWithoutExperiments()
        await ffnDebtConsolidationPage.isPageDisplayed()

        // Header doesn't have validation so far
        //await ffnDebtConsolidationPage.headerComponent.verifyHeaderLinks()
        await ffnDebtConsolidationPage.footerComponent.verifyFooterLinks()

    })
})