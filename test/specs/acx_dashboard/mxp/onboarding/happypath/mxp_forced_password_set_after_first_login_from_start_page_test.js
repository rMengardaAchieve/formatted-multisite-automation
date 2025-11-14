/**
 * @author drodriguezFDR
 * @date 11-25-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { peterHarris } = require('../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Happy Path', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/13542089
        this.currentTest.testId = 13542089
        this.tags = ['Achieve', 'MXP', 'spinwheel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding from start flow - User is forced to set his password if did not after 2nd login', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpOverviewPage = await mxpDataGenerator.doMXPOnboardingUsingSingleEmailSignup(userData, peterHarris)
        await mxpOverviewPage.isDisplayed()
        const signInPage = await mxpOverviewPage.headerSection.doLogoutAndGoToSignIn(true)

        const createPasswordPage = await signInPage.doSignInAndGoToCreatePassword(userData.email)
        await createPasswordPage.isDisplayed()

    })
})