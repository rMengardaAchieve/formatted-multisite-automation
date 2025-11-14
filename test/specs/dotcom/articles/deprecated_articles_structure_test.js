/**
 * @author mhuang
 * @date 01-03-2023
*/

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Articles Page - Structure Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373631
        this.currentTest.testId = 3373631
        this.tags = ['Achieve','Articles', 'Structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Articles Page - Structure Test', async () => {
        const articlesPage = new ArticlesPage()

        await articlesPage.navigate()
        await articlesPage.validatePageStructure(false)
    })
})