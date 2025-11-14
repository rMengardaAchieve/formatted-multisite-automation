/**
 * @author mhuang
 * @date 01-06-2023
*/

const ConsumerBlogPage = require('../../../../pages/dotcom/consumer_blog/consumer_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Consumer Blog Style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373623
        this.currentTest.testId = 3373623
        this.tags = ['Achieve','Style', 'Consumer Blog', 'Blog']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Consumer Blog CSS Style', async () => {
        const consumerBlogPage = new ConsumerBlogPage()
        await consumerBlogPage.navigate()
        await consumerBlogPage.validateCssStyle()
    })
})