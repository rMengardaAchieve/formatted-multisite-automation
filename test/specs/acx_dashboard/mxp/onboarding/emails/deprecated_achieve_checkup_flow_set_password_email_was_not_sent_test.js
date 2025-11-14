/**
 * @author drodriguezFDR
 * @date 07-04-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { markMayerberger } = require('../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Happy Path', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11243566
        this.currentTest.testId = 11243566
        this.tags = ['Achieve', 'MXP', 'spinwheel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding from debtCheckup - User will not receive the create password email', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpOverviewPage = await mxpDataGenerator.doMXPOnboardingUsingDebtCheckup(userData, markMayerberger)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.verifySetPasswordEmail(userData.email, false)
    })
})