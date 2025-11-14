/**
 * @author drodriguezFDR
 * @date 05-06-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const authenticationApi = require('../../../../../../utils/apis/hub/authentication_api.js')
const profileApi = require('../../../../../../utils/apis/hub/profile-api.js')
const { marySomers } = require('../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Happy Path', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10315110
        this.currentTest.testId = 10315110
        this.tags = ['Achieve', 'MXP', 'spinwheel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding from debtCheckup - User is eligible for AHL-APL Offer', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpOverviewPage = await mxpDataGenerator.doMXPOnboardingUsingDebtCheckup(userData, marySomers)
        await mxpOverviewPage.isDisplayed()

        await mxpOverviewPage.loanCheckOutSection.isDisplayed()
        const findPersonalizedPage = await mxpOverviewPage.loanCheckOutSection.goToFindPersonalizedPage()
        await findPersonalizedPage.isDisplayed()

        //Updating SSN to get APL offers
        const authData = await authenticationApi.getAuthenticationUserData(userData.email)
        await profileApi.updateProfileId(authData.user.primary_profile_id, profileApi.getSSNBody(marySomers.ssn))

        const loanOffersPage = await findPersonalizedPage.fillFormAndContinue(15000, 165000)
        await loanOffersPage.isDisplayed()
        await loanOffersPage.comparisonOfferSection.isDisplayed()
        await loanOffersPage.comparisonOfferSection.isDisplayedByLoanCard({ hasAhlOffer: true, hasAplOffer: true })

    })
})