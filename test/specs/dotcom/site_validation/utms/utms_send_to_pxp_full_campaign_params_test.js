/**
 * @author drodriguez
 * @date 02-11-2025
*/

const HomePageV2 = require('../../../../../pages/dotcom/home_v2/home_v2_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { campaigns } = require('../../../../../data/dotcom/achieve_data')

describe('UTMs tests', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/15354384
        this.currentTest.testId = 15354384
        this.tags = ['utms']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Full campaign utms will be send to PXP', async () => {
        const homeV2Page = new HomePageV2()
        await homeV2Page.navigateAddingQueryParameter(campaigns.publicCampaign)
        const usedParameters = await homeV2Page.getParametersFromStringUrl(campaigns.publicCampaign)

        await homeV2Page.valueProps1.isComponentDisplayed()

        const plEligibilityPage = await homeV2Page.headerComponent.goToGetStarted()
        await plEligibilityPage.isPageDisplayed()
        await plEligibilityPage.validateUrlParameters(usedParameters)
    })
})