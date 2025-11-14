/**
 * @author mhuang
 * @date 02-09-2024
*/

const AuthorsListingPage = require('../../../../../pages/dotcom/authors/author_listing_page/authors_listing_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Authors Listing Page Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9081178
        this.currentTest.testId = 9081178
        this.tags = ['Achieve', 'Authors']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Listing Page - Text Validation', async () => {
        const authorsListingPage = new AuthorsListingPage()
        await authorsListingPage.navigate()
        await authorsListingPage.validateStaticContent()
    })
})