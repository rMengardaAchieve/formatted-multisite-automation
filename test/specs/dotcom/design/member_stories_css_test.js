/**
 * @author mhuang
 * @date 11-23-2022
*/

const MemberStoriesPage = require('../../../../pages/dotcom/member_stories/member_stories_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Member Stories style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3184449
        this.currentTest.testId = 3184449
        this.tags = ['Member Stories', 'Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Member Stories CSS style', async () => {
        const memberStoriesPage = new MemberStoriesPage()
        await memberStoriesPage.navigate()
        await memberStoriesPage.validationMemberStoriesCssStyle()
    })
})