/**
 * @author mhuang
 * @date 02-09-2024
*/

const AuthorsListingPage = require('../../../../../pages/dotcom/authors/author_listing_page/authors_listing_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Authors Listing Page CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/9081182
        this.currentTest.testId = 9081182
        this.tags = ['Achieve', 'Authors', 'CTA', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Listing Page - CTA Validation', async () => {
        const authorsListingPage = new AuthorsListingPage()
        await authorsListingPage.navigate()
        await authorsListingPage.isDisplayed()
        await authorsListingPage.validateCTA()
    })
})