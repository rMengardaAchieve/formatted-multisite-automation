/**
 * @author mhuang
 * @date 10-31-23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionWhy = require('../../../../../pages/dotcom/achieve_resolution/why/ar_why_page.js')

describe('Achieve Resolution Why - Structure Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6288945
        this.currentTest.testId = 6288945
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - Why', 'Structure1']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution Why - Structure Validation', async () => {
        const achieveResolutionWhyPage = new AchieveResolutionWhy()
        await achieveResolutionWhyPage.navigate()
        await achieveResolutionWhyPage.validatePageStructure()
    })
})