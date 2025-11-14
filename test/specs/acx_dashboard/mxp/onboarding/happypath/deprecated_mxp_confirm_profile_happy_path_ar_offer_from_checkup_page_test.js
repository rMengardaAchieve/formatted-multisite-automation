/**
 * @author drodriguezFDR
 * @date 04-30-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { johnPositive } = require('../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Happy Path', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10220003
        this.currentTest.testId = 10220003
        this.tags = ['Achieve', 'MXP', 'spinwheel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding from debtCheckup - User is eligible for AR offer', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpOverviewPage = await mxpDataGenerator.doMXPOnboardingUsingDebtCheckup(userData, johnPositive)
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