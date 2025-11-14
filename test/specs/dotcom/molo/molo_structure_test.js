/**
 * @author mhuang
 * @date 02-16-2022
*/

const MoloPage = require('../../../../pages/dotcom/molo/molo_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Molo Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3986793
        this.currentTest.testId = 3986793
        this.tags = ['Achieve','Molo', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Molo Page - Structure Test', async () => {
        const moloPage = new MoloPage()

        await moloPage.navigate()
        await moloPage.validatePageStructure(false)
    })
})