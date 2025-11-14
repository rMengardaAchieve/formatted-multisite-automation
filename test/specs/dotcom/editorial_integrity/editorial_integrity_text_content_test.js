/**
 * @author rmengarda
 * @date 07-28-2025
*/

const EditorialIntegrityPage = require('../../../../pages/dotcom/editorial_integrity/editorial_integrity_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Editorial Integrity Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/18152385
        this.currentTest.testId = 18152385
        this.tags = ['Achieve', 'Editorial Integrity', 'legal text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Editorial Integrity Page - Validate Page Has Some Text Content', async () => {
        const editorialIntegrityPage = new EditorialIntegrityPage()

        await editorialIntegrityPage.navigate()
        await editorialIntegrityPage.isDisplayed()
        await editorialIntegrityPage.validatePageHasContent()
    })
})