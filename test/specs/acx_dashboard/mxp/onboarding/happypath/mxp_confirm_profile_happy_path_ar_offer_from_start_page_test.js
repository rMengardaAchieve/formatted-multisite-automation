/**
 * @author drodriguezFDR
 * @date 07-02-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { johnPositiveTwo } = require('../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Happy Path', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11185946
        this.currentTest.testId = 11185946
        this.tags = ['Achieve', 'MXP', 'spinwheel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding from start flow - User is eligible for AR offer', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpOverviewPage = await mxpDataGenerator.doMXPOnboardingUsingSingleEmailSignup(userData, johnPositiveTwo)
        await mxpOverviewPage.isDisplayed()

        if (await mxpOverviewPage.isAchievePaymentHigherThanCfos()) {
            logger.log('Achieve Payment is higher than CFOS monthly payment')
            await mxpOverviewPage.barGraphSectionPage.isNotDisplayedWithAr()
            await mxpOverviewPage.debtGraphSection.isDisplayedCongratsSection() //Removed from overview
        } else {
            logger.log('Achieve Payment is lower than CFOS monthly payment')
            await mxpOverviewPage.barGraphSectionPage.isDisplayedWithARoffer()
            await mxpOverviewPage.debtGraphSection.isNotDisplayed() //Removed from overview
        }
    })
})