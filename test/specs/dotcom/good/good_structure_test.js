/**
 * @author mhuang
 * @date 03-27-23
*/

const GoodPage = require('../../../../pages/dotcom/good_app/good_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Good Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4297572
        this.currentTest.testId = 4297572
        this.tags = ['Achieve','Good', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Good Page - Structure Test', async () => {
        const goodPage = new GoodPage()

        await goodPage.navigate()
        await goodPage.validatePageStructure(false)
    })
})