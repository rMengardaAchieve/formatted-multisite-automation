/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const achieveData = require('../../../../../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const WfsADRProgramPage = require('../../../../../../../../../pages/dotcom/landing_pages/weekly_financial_solutions/articles/adr_program.js')

describe('Landing Page - Achieve', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17166072
        this.currentTest.testId = 17166072
        this.tags = ['dotcom_landing', 'landing_adr']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Weekly Financial Solutions - Campaign UTMs validation on ADR Program', async () => {
        const wfsADRProgramPage = new WfsADRProgramPage()
        await wfsADRProgramPage.navigate({ utms: achieveData.campaigns.publicCampaign })
        const usedParameters = await wfsADRProgramPage.getParametersFromStringUrl(achieveData.campaigns.publicCampaign)
        await wfsADRProgramPage.verifyGenericGlobalLinksAndUtms({ usedParameters: usedParameters })
    })
})