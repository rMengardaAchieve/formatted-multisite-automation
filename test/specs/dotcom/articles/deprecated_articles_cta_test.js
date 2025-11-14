/**
 * @author mhuang
 * @date 01-03-2023
*/

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Articles CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3654720
        this.currentTest.testId = 3654720
        this.tags = ['Achieve', 'Articles', 'cta']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Articles - CTA Validation', async () => {
        const articlesPage = new ArticlesPage()
        await articlesPage.navigate()
        await articlesPage.validateCTA()
    })
})