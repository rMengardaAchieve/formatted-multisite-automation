/**
 * @author mhuang
 * @date 01-06-2023
*/

const CorporateBlog = require('../../../../pages/dotcom/corporate_blog/corporate_blog_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Corporate Blog Page - Structure Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3373627
        this.currentTest.testId = 3373627
        this.tags = ['Achieve','Corporate Blog', 'Structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Corporate Blog Page - Structure Test', async () => {
        const corporateblogPage = new CorporateBlog()

        await corporateblogPage.navigate()
        await corporateblogPage.validatePageStructure(false)
    })
})