/**
 * @author mhuang
 * @date 10-06-23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionWhy = require('../../../../../pages/dotcom/achieve_resolution/why/ar_why_page.js')

describe('Validate Achieve Resolution why Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6189289
        this.currentTest.testId = 6189289
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - Why', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution Why - Text Validation', async () => {
        const achieveResolutionWhyPage = new AchieveResolutionWhy()
        await achieveResolutionWhyPage.navigate()
        await achieveResolutionWhyPage.validateStaticContent()
    })
})