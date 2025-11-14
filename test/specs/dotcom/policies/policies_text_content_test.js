/**
 * @author mhuang
 * @date 10-12-2022
*/

const PoliciesPage = require('../../../../pages/dotcom/policies/policies_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Policies Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2216340
        this.currentTest.testId = 2216340
        this.tags = ['Achieve','Policies', 'legal text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Policies Page - Validate Page Has Some Text Content', async () => {
        const policiesPage = new PoliciesPage()

        await policiesPage.navigate()
        await policiesPage.validatePageHasContent()
    })
})