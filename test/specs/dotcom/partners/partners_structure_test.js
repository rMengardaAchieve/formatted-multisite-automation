/**
 * @author mhuang
 * @date 02-27-2023
*/

const PartnersPage = require('../../../../pages/dotcom/partners/partners_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Partners Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4068353
        this.currentTest.testId = 4068353
        this.tags = ['Achieve','Partners', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Partners Page - Structure Test', async () => {
        const partnersPage = new PartnersPage()

        await partnersPage.navigate()
        await partnersPage.validatePageStructure(false)
    })
})