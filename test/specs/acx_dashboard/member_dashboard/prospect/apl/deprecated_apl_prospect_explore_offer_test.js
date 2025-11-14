/**
 * @author drodriguezFDR
 * @date 02-15-2024
*/

//Data management
const logger = require('@ffn/automation-core/utils/wdio/logger')
const growthDataGenerator = require('../../../../../../data/growth/growth_data_generator.js')
const leadsData = require('../../../../../../data/acx_auth/leads_data.js').getLeads()
const dashboardData = require('../../../../../../data/acx_dashboard/achieve/dashboard_data.js')

//POM
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')

//API Helpers
const authenticationApi = require('../../../../../../utils/apis/hub/authentication_api.js')
const productInteractionApi = require('../../../../../../utils/apis/hub/product_interaction_api.js')

describe('Prospect - APL offer select', function () {
    this.retries(0) //Getting issue from Growth so will be updated to 1 once fixed

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9256121
        this.currentTest.testId = 9256121
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1239'
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Prospect user clicks on Explore CTA and user is going to APL portal', async () => {
        //Creating loan from Growth
        const email = await growthDataGenerator.createLoanUsingFlow602(leadsData.markMayerberger, { hasApl: true })

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(email)
        const offersPage = await passwordlessPage.fillCodeAndContinueToPxpReviewVerification(await passwordlessPage.getOtpCodeFromEmail())

        //Verifying user was logged
        await offersPage.isDisplayed()

        //Waiting for HUB Update to Applicant
        let primaryProfile = await authenticationApi.getPrimaryProfileIdFromUser(email)
        await browser.addStep('Verifying Offer was updated in HUB', await productInteractionApi.waitForProductInteractionToContains(primaryProfile, dashboardData.loanStates.hub.applicant, dashboardData.loanTypes.apl.fplus))

        //Verifying APL offers is pre-selected as default
        await offersPage.verifyAplInflightCard()
    })
})