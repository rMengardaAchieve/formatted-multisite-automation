/**
 * @author mhuang
 * @date 12-21-2023
*/

const ConsumerBlogPage = require('../../../../pages/dotcom/consumer_blog/consumer_blog_page.js')

describe('Validate ADA in Consumer Blog', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280045
        this.currentTest.testId = 8280045
        this.tags = ['achieve','ada','accessibility']
    })

    it('Consumer Blog - Accessibility Test', async () => {
        const consumerBlogPage = new ConsumerBlogPage()
        await consumerBlogPage.navigate()
        await consumerBlogPage.runAccessibilityTest('consumer_blog')
    })
})