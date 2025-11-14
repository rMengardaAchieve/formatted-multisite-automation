/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const achieveData = require('../../../../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const UsResidentsDebtRelief = require('../../../../../../../../pages/dotcom/advertorial/achieve/articles/us_residents_debt_relief.js')

describe('Advertorial Page - Achieve', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17264398
        this.currentTest.testId = 17264398
        this.tags = ['dotcom_landing', 'landing_achieve']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve US Resident DR - Organic UTMs validation on header links', async () => {
        const usResidentsDebtReliefPage = new UsResidentsDebtRelief()
        await usResidentsDebtReliefPage.navigateWithoutExperiments()
        await usResidentsDebtReliefPage.isPageDisplayed()
        let usedParameters = await usResidentsDebtReliefPage.getParametersFromStringUrl(achieveData.campaigns.publicOrganic)
        const mpProductPickerPage = await usResidentsDebtReliefPage.headerComponent.clickOnGetStartedAndGoToProductPickerPage()
        await mpProductPickerPage.isDisplayed()
        await usResidentsDebtReliefPage.validateUrlParameters(usedParameters)

        // Back to Landing page
        await usResidentsDebtReliefPage.navigateWithoutExperiments()

        // Verifying utms on HP
        const homePage = await usResidentsDebtReliefPage.headerComponent.clickOnLogoAndGoToAchieveHomePage()
        await homePage.isDisplayed()
        await homePage.validateUrlParameters(null)
    })
})