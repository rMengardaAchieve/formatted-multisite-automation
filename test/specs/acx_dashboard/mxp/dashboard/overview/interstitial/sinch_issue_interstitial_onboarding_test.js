/**
 * @author drodriguezFDR
 * @date 05-28-2024
*/

const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { peterHarris } = require('../../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Onboarding page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10672181
        this.currentTest.testId = 10672181
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Interstitial - Verify interstitial content', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpOverviewPage = await mxpDataGenerator.doMXPOnboardingUsingSingleEmailSignup(userData, { profile: peterHarris })
        await mxpOverviewPage.interstitialLoadingStep.validateContent()
        await mxpOverviewPage.isDisplayed()

    })
})