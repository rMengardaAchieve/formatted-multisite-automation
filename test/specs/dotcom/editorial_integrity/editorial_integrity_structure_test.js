/**
 * @author rmengarda
 * @date 07-28-2025
*/

const EditorialIntegrityPage = require('../../../../pages/dotcom/editorial_integrity/editorial_integrity_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Editorial Integrity Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/18152387
        this.currentTest.testId = 18152387
        this.tags = ['Achieve', 'Editorial Integrity', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Editorial Integrity Page - Structure Test', async () => {
        const editorialIntegrityPage = new EditorialIntegrityPage()

        await editorialIntegrityPage.navigate()
        await editorialIntegrityPage.isDisplayed()
        await editorialIntegrityPage.validatePageStructure(false)
    })
})