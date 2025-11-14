/**
 * @author mhuang
 * @date 11-27-2022
*/

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Articles Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373634
        this.currentTest.testId = 3373634
        this.tags = ['Achieve', 'Articles', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Articles - Text Validation', async () => {
        const articlesPage = new ArticlesPage()
        await articlesPage.navigate()
        await articlesPage.validateArticlesStaticContent()
    })
})