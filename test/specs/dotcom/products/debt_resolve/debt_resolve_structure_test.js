/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const DebtResolvePage = require('../../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Debt resolve Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2311966
        this.currentTest.testId = 2311966
        this.tags = ['Achieve', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt resolve - Structure validation', async () => {
        const debtResolvePage = new DebtResolvePage()
        await debtResolvePage.navigate()
        await debtResolvePage.validatePageStructure()
    })
})
