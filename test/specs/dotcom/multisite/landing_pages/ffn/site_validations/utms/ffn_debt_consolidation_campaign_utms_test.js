/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const achieveData = require('../../../../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const FFNDebtConsolidation = require('../../../../../../../../pages/dotcom/landing_pages/ffn/articles/debt_consolidation.js')

describe('Landing Page - FFN', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17266525
        this.currentTest.testId = 17266525
        this.tags = ['dotcom_landing', 'landing_ffn']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('FFN Debt consolidation - Campaign UTMs validation', async () => {
        const ffnDebtConsolidationPage = new FFNDebtConsolidation()
        await ffnDebtConsolidationPage.navigateAddingQueryParameter(achieveData.campaigns.publicCampaign)
        await ffnDebtConsolidationPage.isPageDisplayed()
        const usedParameters = await ffnDebtConsolidationPage.getParametersFromStringUrl(achieveData.campaigns.publicCampaign)

        // Header doesn't have links

        // Verifying utms on HP
        await ffnDebtConsolidationPage.verifyFooterUtms(usedParameters)
    })
})