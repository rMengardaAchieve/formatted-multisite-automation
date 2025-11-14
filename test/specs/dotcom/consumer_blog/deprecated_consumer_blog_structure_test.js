/**
 * @author mhuang
 * @date 01-06-2023
*/

const ConsumerBlogPage = require('../../../../pages/dotcom/consumer_blog/consumer_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Consumer Blog - Structure Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373605
        this.currentTest.testId = 3373605
        this.tags = ['Achieve', 'Consumer Blog', 'Structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Consumer Blog - Structure Test', async () => {
        const consumerBlogPage = new ConsumerBlogPage()
        await consumerBlogPage.navigate()
        await consumerBlogPage.validatePageStructure(false)
    })
})