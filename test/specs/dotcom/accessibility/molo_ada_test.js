/**
 * @author mhuang
 * @date 12-21-2023
*/

const MoloPage = require('../../../../pages/dotcom/molo/molo_page.js')

describe('Validate ADA in Molo Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280555
        this.currentTest.testId = 8280555
        this.tags = ['achieve','ada','accessibility']
    })

    it('Molo Page - Accessibility Test', async () => {
        const moloPage = new MoloPage()
        await moloPage.navigate()
        await moloPage.runAccessibilityTest('molo_page')
    })
})