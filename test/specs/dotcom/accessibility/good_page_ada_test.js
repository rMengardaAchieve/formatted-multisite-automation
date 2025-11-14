/**
 * @author mhuang
 * @date 12-21-2023
*/

const GoodPage = require('../../../../pages/dotcom/good_app/good_page.js')

describe('Validate ADA in Good Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280553
        this.currentTest.testId = 8280553
        this.tags = ['achieve','ada','accessibility']
    })

    it('Good Page - Accessibility Test', async () => {
        const goodPage = new GoodPage()
        await goodPage.navigate()
        await goodPage.runAccessibilityTest('good_page')
    })
})