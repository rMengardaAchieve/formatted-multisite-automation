/**
 * @author mhuang
 * @date 09-13-2022
*/

const LicensesPage = require('../../../../pages/dotcom/licenses/licenses_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Licenses Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2858218
        this.currentTest.testId = 2858218
        this.tags = ['Achieve', 'Licenses', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Licenses Page - Structure Test', async () => {
        const licensesPage = new LicensesPage()

        await licensesPage.navigate()
        await licensesPage.isDisplayed()
        await licensesPage.validatePageStructure(false)
    })
})