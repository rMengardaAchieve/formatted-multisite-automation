/**
 * @author mhuang
 * @date 10-06-23
*/

const AchieveResolutionHow = require('../../../../../pages/dotcom/achieve_resolution/how/ar_how_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Achieve Resolution How Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6189288
        this.currentTest.testId = 6189288
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - How', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution How - Text Validation', async () => {
        const achieveResolutionHowPage = new AchieveResolutionHow()
        await achieveResolutionHowPage.navigate()
        await achieveResolutionHowPage.validateStaticContent()
    })
})