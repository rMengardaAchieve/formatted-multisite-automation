/**
 * @author mhuang
 * @date 01-06-2022
*/

const CorporateBlog = require('../../../../pages/dotcom/corporate_blog/corporate_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Corporate Blog Style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373629
        this.currentTest.testId = 3373629
        this.tags = ['Achieve','Style', 'Corporate Blog', 'Blog']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Corporate Blog CSS Style', async () => {
        const corporateBlog = new CorporateBlog()
        await corporateBlog.navigate()
        await corporateBlog.validateCssStyle()
    })
})