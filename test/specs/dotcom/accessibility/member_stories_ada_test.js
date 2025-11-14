/**
 * @author mhuang
 * @date 12-21-2023
*/

const MemberStoriesPage = require('../../../../pages/dotcom/member_stories/member_stories_page.js')

describe('Validate ADA in Member Stories Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280551
        this.currentTest.testId = 8280551
        this.tags = ['achieve','ada','accessibility']
    })

    it('Member Stories Page - Accessibility Test', async () => {
        const memberStoriesPage = new MemberStoriesPage()
        await memberStoriesPage.navigate()
        await memberStoriesPage.runAccessibilityTest('member_stories')
    })
})