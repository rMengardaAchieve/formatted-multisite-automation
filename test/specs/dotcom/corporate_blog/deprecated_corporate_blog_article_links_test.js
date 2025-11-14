/**
 * @author mhuang
 * @date 03-06-2023
*/

const CorporateBlogPage = require('../../../../pages/dotcom/corporate_blog/corporate_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Corporate Blog Article Links', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4137298
        this.currentTest.testId = 4137298
        this.tags = ['Achieve', 'Corporate Blog', 'Article Links']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Corporate Blog - Article Links Validation', async () => {
        const corporateBlogPage = new CorporateBlogPage()
        await corporateBlogPage.navigate()
        await corporateBlogPage.validateArticleLinks()
    })
})