/**
 * @author mhuang
 * @date 02-08-23
*/

const MoloPage = require('../../../../pages/dotcom/molo/molo_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Molo Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3930319
        this.currentTest.testId = 3930319
        this.tags = ['Achieve','Molo', 'Text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Molo Page - Validate Page Text Content', async () => {
        const moloPage = new MoloPage()

        await moloPage.navigate()
        await moloPage.validateStaticContent()
    })
})