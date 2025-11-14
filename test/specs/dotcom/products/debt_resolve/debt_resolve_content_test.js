/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const DebtResolvePage = require('../../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Debt resolve static content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2311970
        this.currentTest.testId = 2311970
        this.tags = ['Achieve', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt resolve - Text Content validation', async () => {
        const debtResolvePage = new DebtResolvePage()
        await debtResolvePage.navigate()
        await debtResolvePage.validateStaticContent()
    })
})
