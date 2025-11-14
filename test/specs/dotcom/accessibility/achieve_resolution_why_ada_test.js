/**
 * @author mhuang
 * @date 12-21-2023
*/

const AchieveResolutionWhy = require('../../../../pages/dotcom/achieve_resolution/why/ar_why_page.js')

describe('Validate ADA in Achieve Resolution Why Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280587
        this.currentTest.testId = 8280587
        this.tags = ['achieve','ada','accessibility']
    })

    it('Achieve Resolution Why Page - Accessibility Test', async () => {
        const achieveResolutionWhy = new AchieveResolutionWhy()
        await achieveResolutionWhy.navigate()
        await achieveResolutionWhy.runAccessibilityTest('ar_why')
    })
})