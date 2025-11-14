/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const DebtResolvePage = require('../../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Debt resolve CTA validation', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/2443592
        this.currentTest.testId = 2443592
        this.tags = ['Achieve', 'cta', 'multitag', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt resolve - CTA validation', async () => {
        const debtResolvePage = new DebtResolvePage()
        await debtResolvePage.navigate()
        await debtResolvePage.isDisplayed()
        await debtResolvePage.validatePageCTA()
    })
})
