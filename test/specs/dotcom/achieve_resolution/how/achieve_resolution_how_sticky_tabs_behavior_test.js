/**
 * @author mhuang
 * @date 10-31-23
*/

const AchieveResolutionHow = require('../../../../../pages/dotcom/achieve_resolution/how/ar_how_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Achieve Resolution How Sticky Tabs Behavior', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6288930
        this.currentTest.testId = 6288930
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - How', 'Sticky Tabs', 'Mobile']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution How - Sticky Tabs Behavior Validation Test', async () => {
        const achieveResolutionHowPage = new AchieveResolutionHow()
        await achieveResolutionHowPage.navigate()
        await achieveResolutionHowPage.validateStickyTabs()
    })
})