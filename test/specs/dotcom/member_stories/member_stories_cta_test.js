/**
 * @author mhuang
 * @date 10-21-2022
*/

const MemberStoriesPage = require('../../../../pages/dotcom/member_stories/member_stories_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Member Stories Page - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3188933
        this.currentTest.testId = 3188933
        this.tags = ['Achieve','Member Stories', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Member Stories Page - CTA Test', async () => {
        const memberStoriesPage = new MemberStoriesPage()

        await memberStoriesPage.navigate()
        await memberStoriesPage.validateCTA()
    })
})