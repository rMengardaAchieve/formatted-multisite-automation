/**
 * @author drodriguezFDR
 * @date 09-06-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const leadsData = require('../../../../../data/acx_auth/leads_data.js').getLeads()
const growthDataGenerator = require('../../../../../data/growth/growth_data_generator.js')

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10707958
        this.currentTest.testId = 10707958
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Login - Achieve Inflight user will be forced to MXP if login from MXP signin', async () => {

        //Creating loan from Growth
        const email = await growthDataGenerator.createLoanUsingFlow602(leadsData.markMayerberger, { hasApl: true, waitForApplicant: true })

        //Generating data
        const mxpSignUpPage = await mxpDataGenerator.goToStartSignUpPage()
        const signInPage = await mxpSignUpPage.goToSignIn()
        await signInPage.isDisplayed()
        const passwordlessPage = await signInPage.doSignInPasswordless(email)
        const mxpCreateProfilePage = await passwordlessPage.fillCodeAndContinueToMXPCreateProfilePage(await passwordlessPage.getOtpCodeFromEmail())
        await mxpCreateProfilePage.isDisplayed()

    })
})