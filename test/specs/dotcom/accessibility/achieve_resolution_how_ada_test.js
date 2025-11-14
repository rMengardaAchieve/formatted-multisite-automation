/**
 * @author mhuang
 * @date 12-21-2023
*/

const AchieveResolutionHow = require('../../../../pages/dotcom/achieve_resolution/how/ar_how_page.js')

describe('Validate ADA in Achieve Resolution How Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280589
        this.currentTest.testId = 8280589
        this.tags = ['achieve','ada','accessibility']
    })

    it('Achieve Resolution How Page - Accessibility Test', async () => {
        const achieveResolutionHow = new AchieveResolutionHow()
        await achieveResolutionHow.navigate()
        await achieveResolutionHow.runAccessibilityTest('ar_how')
    })
})