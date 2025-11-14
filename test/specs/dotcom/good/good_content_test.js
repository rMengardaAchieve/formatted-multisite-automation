/**
 * @author mhuang
 * @date 03/24/23
*/

const GoodPage = require('../../../../pages/dotcom/good_app/good_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Good Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4297570
        this.currentTest.testId = 4297570
        this.tags = ['Achieve', 'Good', 'Text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Good Page - Validate Page Text Content', async () => {
        const goodPage = new GoodPage()

        await goodPage.navigate()
        await goodPage.validateStaticContent()
    })
})