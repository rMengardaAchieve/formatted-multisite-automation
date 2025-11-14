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
        // https://ffn.testrail.io/index.php?/cases/view/17264397
        this.currentTest.testId = 17264397
        this.tags = ['dotcom_advertorial', 'advertorial_achieve']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve US Resident DR - Campaign UTMs validation on header links', async () => {
        const usResidentsDebtReliefPage = new UsResidentsDebtRelief()
        await usResidentsDebtReliefPage.navigateAddingQueryParameter(achieveData.campaigns.publicCampaign)
        await usResidentsDebtReliefPage.isPageDisplayed()
        const usedParameters = await usResidentsDebtReliefPage.getParametersFromStringUrl(achieveData.campaigns.publicCampaign)

        const mpProductPickerPage = await usResidentsDebtReliefPage.headerComponent.clickOnGetStartedAndGoToProductPickerPage()
        await mpProductPickerPage.isDisplayed()
        await usResidentsDebtReliefPage.validateUrlParameters(usedParameters)

        // Back to Landing page
        await usResidentsDebtReliefPage.navigateAddingQueryParameter(achieveData.campaigns.publicCampaign)

        // Verifying utms on HP
        const homePage = await usResidentsDebtReliefPage.headerComponent.clickOnLogoAndGoToAchieveHomePage()
        await homePage.isDisplayed()
        await homePage.validateUrlParameters(usedParameters)

    })
})