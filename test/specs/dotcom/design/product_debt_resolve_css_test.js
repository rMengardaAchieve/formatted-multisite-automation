/**
 * @author drodriguezFDR
 * @date 07-20-2022
*/

const DebtResolvePage = require('../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Debt Resolve style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2216335
        this.currentTest.testId = 2311968
        this.tags = ['Achieve', 'Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Debt Resolve CSS style', async () => {
        const debtResolvePage = new DebtResolvePage()
        await debtResolvePage.navigate()
        await debtResolvePage.validateCssStyle()
    })
})