/**
 * @author mhuang
 * @date 10-12-2022
*/

const LicensesPage = require('../../../../pages/dotcom/licenses/licenses_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Licenses Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3083458
        this.currentTest.testId = 3083458
        this.tags = ['Achieve','Licenses', 'legal text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Licenses Page - Validate Page Has Some Text Content', async () => {
        const licensesPage = new LicensesPage()

        await licensesPage.navigate()
        await licensesPage.validatePageHasContent()
    })
})