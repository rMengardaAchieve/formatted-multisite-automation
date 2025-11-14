/**
 * @author mhuang
 * @date 02-27-23
*/

const PartnersPage = require('../../../../pages/dotcom/partners/partners_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Partners Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4068352
        this.currentTest.testId = 4068352
        this.tags = ['Achieve', 'Partners', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Partners Page - Validate Page CTA', async () => {
        const partnersPage = new PartnersPage()

        await partnersPage.navigate()
        await partnersPage.validateCTA()
    })
})