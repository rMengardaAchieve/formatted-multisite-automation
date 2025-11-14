/**
 * @author mhuang
 * @date 02-12-2024
*/

const AuthorsListingPage = require('../../../../../pages/dotcom/authors/author_listing_page/authors_listing_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Authors Listing Page Pagination Limit Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9081181
        this.currentTest.testId = 9081181
        this.tags = ['Achieve', 'Authors', 'Pagination']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Listing Page - Pagination Limit Validation', async () => {
        const authorsListingPage = new AuthorsListingPage()
        await authorsListingPage.navigate()
        await authorsListingPage.isDisplayed()
        await authorsListingPage.validateDefaultPaginationLimit()
    })
})