/**
 * @author mhuang
 * @date 02-12-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AuthorsListingPage = require('../../../../../pages/dotcom/authors/author_listing_page/authors_listing_page')

describe('Validate Authors Listing Page Style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9081180
        this.currentTest.testId = 9081180
        this.tags = ['Achieve', 'Style', 'Authors']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Authors Listing Page CSS Style', async () => {
        const authorsListingPage = new AuthorsListingPage()
        await authorsListingPage.navigate()
        await authorsListingPage.isDisplayed()
        await authorsListingPage.validateCssStyle()
    })
})