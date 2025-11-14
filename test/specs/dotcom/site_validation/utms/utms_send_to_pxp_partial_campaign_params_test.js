/**
 * @author drodriguez
 * @date 02-11-2025
*/

const HomePageV2 = require('../../../../../pages/dotcom/home_v2/home_v2_page.js')
const { campaigns } = require('../../../../../data/dotcom/achieve_data')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('UTMs tests', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/15354386
        this.currentTest.testId = 15354386
        this.tags = ['utms']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Partial campaign utms will be send to PXP and missing were added', async () => {
        const partialUrl = '?utm_source=qa_test_source&utm_media=qa_test_media'
        const homeV2Page = new HomePageV2()
        await homeV2Page.navigateAddingQueryParameter(partialUrl)
        const usedParameters = await homeV2Page.getParametersFromStringUrl(partialUrl)
        let expectedOrganic = await homeV2Page.getParametersFromStringUrl(campaigns.publicOrganic)

        //Building expected parameters
        expectedOrganic.filter(elem => !elem.includes('utm_source') && !elem.includes('utm_media')) //Removed used parameters
        usedParameters.concat(expectedOrganic) //Merging usedParameters with pending organic utms

        await homeV2Page.valueProps1.isComponentDisplayed()

        const plEligibilityPage = await homeV2Page.headerComponent.goToGetStarted()
        await plEligibilityPage.isPageDisplayed()
        await plEligibilityPage.validateUrlParameters(usedParameters)

    })
})