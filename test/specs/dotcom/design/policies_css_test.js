/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const PoliciesPage = require('../../../../pages/dotcom/policies/policies_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Policies style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2216341
        this.currentTest.testId = 2216341
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Policies CSS style', async () => {
        const policiesPage = new PoliciesPage()
        await policiesPage.navigate()
        await policiesPage.validateCssStyle()
    })
})