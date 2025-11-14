/**
 * @author mhuang
 * @date 10-31-23
*/

const AchieveResolutionHow = require('../../../../../pages/dotcom/achieve_resolution/how/ar_how_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Achieve Resolution How - Structure Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6288944
        this.currentTest.testId = 6288944
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - How', 'Structure1']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution How - Structure Validation', async () => {
        const achieveResolutionHowPage = new AchieveResolutionHow()
        await achieveResolutionHowPage.navigate()
        await achieveResolutionHowPage.validatePageStructure()
    })
})