/**
 * @author mhuang
 * @date 12-21-2023
*/

const LicensesPage = require('../../../../pages/dotcom/licenses/licenses_page.js')

describe('Validate ADA in Licenses Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280554
        this.currentTest.testId = 8280554
        this.tags = ['achieve','ada','accessibility']
    })

    it('Licenses Page - Accessibility Test', async () => {
        const licensesPage = new LicensesPage()
        await licensesPage.navigate()
        await licensesPage.runAccessibilityTest('licenses_page')
    })
})