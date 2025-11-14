/**
 * @author mhuang
 * @date 01-06-2023
*/

const ConsumerBlogPage = require('../../../../pages/dotcom/consumer_blog/consumer_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Consumer Blog Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373622
        this.currentTest.testId = 3373622
        this.tags = ['Achieve', 'Consumer Blog']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Consumer Blog - Text Validation', async () => {
        const consumerBlogPage = new ConsumerBlogPage()
        await consumerBlogPage.navigate()
        await consumerBlogPage.validateStaticContent()
    })
})