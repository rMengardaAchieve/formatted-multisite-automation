/**
 * @author mhuang
 * @date 12-21-2023
*/

const PartnersPage = require('../../../../pages/dotcom/partners/partners_page.js')

describe('Validate ADA in Partners Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280556
        this.currentTest.testId = 8280556
        this.tags = ['achieve','ada','accessibility']
    })

    it('Partners Page - Accessibility Test', async () => {
        const partnersPage = new PartnersPage()
        await partnersPage.navigate()
        await partnersPage.runAccessibilityTest('partners_page')
    })
})