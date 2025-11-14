/**
 * @author mhuang
 * @date 02-12-2024
*/

const AuthorsListingPage = require('../../../../../pages/dotcom/authors/author_listing_page/authors_listing_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Authors Listing Page Structure Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9081179
        this.currentTest.testId = 9081179
        this.tags = ['Achieve', 'Authors', 'Structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Listing Page - Page Structure Test', async () => {
        const authorsListingPage = new AuthorsListingPage()
        await authorsListingPage.navigate()
        await authorsListingPage.isDisplayed()
        await authorsListingPage.validatePageStructure()
    })
})