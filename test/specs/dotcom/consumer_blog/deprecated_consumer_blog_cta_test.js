/**
 * @author mhuang
 * @date 01-06-2023
*/

const ConsumerBlogPage = require('../../../../pages/dotcom/consumer_blog/consumer_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Consumer Blog CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3674100
        this.currentTest.testId = 3674100
        this.tags = ['Achieve', 'Consumer Blog']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Consumer Blog - CTA Validation', async () => {
        const consumerBlogPage = new ConsumerBlogPage()
        await consumerBlogPage.navigate()
        await consumerBlogPage.validateCTA()
    })
})