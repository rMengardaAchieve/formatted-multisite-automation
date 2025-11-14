/**
 * @author drodriguezFDR
 * @date 09-07-2022
*/

const PressKit = require('../../../../../pages/dotcom/press/press_kit/press_kit_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Press Kit static content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2825215
        this.currentTest.testId = 2825215
        this.tags = ['Achieve', 'content', 'press']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Press Kit - Text Content validation', async () => {
        const pressKitPage = new PressKit()
        await pressKitPage.navigate()
        await pressKitPage.validateStaticContent()
    })
})
