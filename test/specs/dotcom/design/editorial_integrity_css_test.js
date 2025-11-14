/**
 * @author rmengarda
 * @date 07-25-2025
*/

const EditorialIntegrityPage = require('../../../../pages/dotcom/editorial_integrity/editorial_integrity_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Editorial Integrity style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/18152386
        this.currentTest.testId = 18152386
        this.tags = ['Achieve', 'Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Editorial Integrity CSS style', async () => {
        const editorialIntegrityPage = new EditorialIntegrityPage()
        await editorialIntegrityPage.navigate()
        await editorialIntegrityPage.isDisplayed()
        await editorialIntegrityPage.validateCssStyle()
    })
})