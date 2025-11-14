/**
 * @author mhuang
 * @date 11-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomePageV2 = require('../../../../pages/dotcom/home_v2/home_v2_page')

describe('Home Page V2 structure validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6553450
        this.currentTest.testId = 6553450
        this.tags = ['Achieve', 'structure', 'Home Page V2']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Page V2 - Page structure test', async () => {
        const homeV2Page = new HomePageV2()
        await homeV2Page.navigate()
        await homeV2Page.validatePageStructure(false)
    })
})