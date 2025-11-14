/**
 * @author mhuang
 * @date 10-12-2022
*/

const PressKit = require('../../../../../pages/dotcom/press/press_kit/press_kit_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Press Kit Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2825217
        this.currentTest.testId = 2825217
        this.tags = ['Achieve','press', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Press Kit Page - Structure Test', async () => {
        const pressKitPage = new PressKit()

        await pressKitPage.navigate()
        await pressKitPage.validatePageStructure(false)
    })
})