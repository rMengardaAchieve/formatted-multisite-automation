/**
 * @author mhuang
 * @date 09-12-2022
*/

const LicensesPage = require('../../../../pages/dotcom/licenses/licenses_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Licenses Page - Navigation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2853653
        this.currentTest.testId = 2853653
        this.tags = ['Achieve', 'Licenses']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Licenses Page - Navigation Test', async () => {
        const licensesPage = new LicensesPage()

        await licensesPage.navigate()
        await licensesPage.isDisplayed()
        await licensesPage.verifyNavigationMenu()
    })
})