/**
 * @author drodriguezFDR
 * @date 07-01-2022
*/

const PoliciesPage = require('../../../../pages/dotcom/policies/policies_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Policies Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2216342
        this.currentTest.testId = 2216342
        this.tags = ['Achieve', 'Policies', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Policies Page - Structure Test', async () => {
        const policiesPage = new PoliciesPage()

        await policiesPage.navigate()
        await policiesPage.isDisplayed()
        await policiesPage.validatePageStructure(false)
    })
})