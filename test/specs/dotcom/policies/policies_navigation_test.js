/**
 * @author drodriguezFDR
 * @date 07-01-2022
*/

const PoliciesPage = require('../../../../pages/dotcom/policies/policies_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Policies Page - Navigation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2208878
        this.currentTest.testId = 2208878
        this.tags = ['Achieve','Policies']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Policies Page - Navigation Test', async () => {
        const policiesPage = new PoliciesPage()

        await policiesPage.navigate()
        await policiesPage.verifyNavigationMenu()
    })
})