/**
 * @author mhuang
 * @date 03-06-2023
*/

const ConsumerBlogPage = require('../../../../pages/dotcom/consumer_blog/consumer_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Consumer Blog Article Links', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4137296
        this.currentTest.testId = 4137296
        this.tags = ['Achieve', 'Consumer Blog', 'Article Links']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Consumer Blog - Article Links Validation', async () => {
        const consumerBlogPage = new ConsumerBlogPage()
        await consumerBlogPage.navigate()
        await consumerBlogPage.validateArticleLinks()
    })
})