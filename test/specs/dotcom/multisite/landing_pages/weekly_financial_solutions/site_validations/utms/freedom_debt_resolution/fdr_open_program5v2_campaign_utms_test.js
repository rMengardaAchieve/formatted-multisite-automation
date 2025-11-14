/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const achieveData = require('../../../../../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const WFSOpenProgramFdrPage = require('../../../../../../../../../pages/dotcom/landing_pages/weekly_financial_solutions/articles/open_program_fdr.js')

describe('Landing Page - Achieve', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17166087
        this.currentTest.testId = 17166087
        this.tags = ['dotcom_landing', 'landing_fdr']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Weekly Financial Solutions - Campaign UTMs validation on FDR Open Program 5v2', async () => {
        const wfsFdrOpenProgramPage = new WFSOpenProgramFdrPage()
        await wfsFdrOpenProgramPage.setCurrentPage(wfsFdrOpenProgramPage.sites.openProgram5v2)
        await wfsFdrOpenProgramPage.navigate({ utms: achieveData.campaigns.publicCampaign })
        const usedParameters = await wfsFdrOpenProgramPage.getParametersFromStringUrl(achieveData.campaigns.publicCampaign)
        await wfsFdrOpenProgramPage.verifyGenericGlobalLinksAndUtms({ usedParameters: usedParameters })
    })
})