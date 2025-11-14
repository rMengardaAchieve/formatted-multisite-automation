/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtResolution = require('../../../../../pages/dotcom/landing_pages/debt_resolution/debt_resolution_page.js')

describe('Debt Resolution Landing Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319454
        this.currentTest.testId = 17319454
        this.tags = ['Achieve', 'Debt Resolution', 'CTA', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Resolution Landing Page - CTA Validation', async () => {
        const debtResolutionPage = new DebtResolution()
        await debtResolutionPage.navigate()
        await debtResolutionPage.validateCTA()
    })
})