/**
 * @author mhuang
 * @date 01-06-2023
*/

const CorporateBlog = require('../../../../pages/dotcom/corporate_blog/corporate_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Corporate Blog Page - CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3674293
        this.currentTest.testId = 3674293
        this.tags = ['Achieve','Corporate Blog', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Corporate Blog Page - CTA Validation', async () => {
        const corporateblogPage = new CorporateBlog()

        await corporateblogPage.navigate()
        await corporateblogPage.validateCTA()
    })
})