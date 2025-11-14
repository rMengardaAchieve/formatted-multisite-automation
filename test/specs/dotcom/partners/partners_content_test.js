/**
 * @author mhuang
 * @date 02-27-23
*/

const PartnersPage = require('../../../../pages/dotcom/partners/partners_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Partners Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4068351
        this.currentTest.testId = 4068351
        this.tags = ['Achieve','Partners', 'Text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Partners Page - Validate Page Text Content', async () => {
        const partnersPage = new PartnersPage()

        await partnersPage.navigate()
        await partnersPage.validateStaticContent()
    })
})