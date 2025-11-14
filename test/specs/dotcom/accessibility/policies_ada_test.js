/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

const Policies = require('../../../../pages/dotcom/policies/policies_page.js')

describe('Validate ADA in Policies', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2235710
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
        this.currentTest.testId = 2235710
        this.tags = ['achieve','ada','accessibility']
    })

    it('Policies - Accessibility Test', async () => {
        const policiesPage = new Policies()
        await policiesPage.navigate()
        await policiesPage.runAccessibilityTest('policies')
    })
})