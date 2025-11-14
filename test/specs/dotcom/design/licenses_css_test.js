/**
 * @author mhuang
 * @date 09-13-2022
*/

const LicensesPage = require('../../../../pages/dotcom/licenses/licenses_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Licenses CSS Style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2858217
        this.currentTest.testId = 2858217
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Licenses CSS style', async () => {
        const licensesPage = new LicensesPage()
        await licensesPage.navigate()
        await licensesPage.validateCssStyle()
    })
})