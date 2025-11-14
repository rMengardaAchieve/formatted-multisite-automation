/**
 * @author mhuang
 * @date 06-17-2022
*/

const PressKit = require('../../../../pages/dotcom/press/press_kit/press_kit_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Press Kit Page Style Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2825216
        this.currentTest.testId = 2825216
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Press Kit Page - CSS Test', async () => {
        const pressKitPage = new PressKit()
        await pressKitPage.navigate()
        await pressKitPage.validateCssStyle()
    })
})