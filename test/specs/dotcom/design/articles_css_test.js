/**
 * @author mhuang
 * @date 01-03-2022
*/

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Articles Style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373633
        this.currentTest.testId = 3373633
        this.tags = ['Achieve', 'Style', 'Articles', 'Blog']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Articles CSS Style', async () => {
        const articlesPage = new ArticlesPage()
        await articlesPage.navigate()
        await articlesPage.validateCssStyle()
    })
})