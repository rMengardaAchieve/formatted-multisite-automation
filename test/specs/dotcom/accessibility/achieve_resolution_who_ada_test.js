/**
 * @author mhuang
 * @date 12-21-2023
*/

const AchieveResolutionWho = require('../../../../pages/dotcom/achieve_resolution/who/ar_who_page.js')

describe('Validate ADA in Achieve Resolution Who Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280588
        this.currentTest.testId = 8280588
        this.tags = ['achieve','ada','accessibility']
    })

    it('Achieve Resolution Who Page - Accessibility Test', async () => {
        const achieveResolutionWho = new AchieveResolutionWho()
        await achieveResolutionWho.navigate()
        await achieveResolutionWho.runAccessibilityTest('ar_who')
    })
})