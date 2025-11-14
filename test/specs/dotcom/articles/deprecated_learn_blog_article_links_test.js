/**
 * @author mhuang
 * @date 03-06-2023
*/

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Articles Blog Article Links', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4137297
        this.currentTest.testId = 4137297
        this.tags = ['Achieve', 'Articles Blog', 'Article Links']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Articles Blog - Article Links Validation', async () => {
        const articlesPage = new ArticlesPage()
        await articlesPage.navigate()
        await articlesPage.validateArticleLinks()
    })
})