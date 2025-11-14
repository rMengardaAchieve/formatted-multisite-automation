/**
 * @author mhuang
 * @date 03-07-2023
*/

const PressRoom = require('../../../../../pages/dotcom/press/press_room/press_room_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Press Room Article Links', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5762'
        // https://ffn.testrail.io/index.php?/cases/view/4150770
        this.currentTest.testId = 4150770
        this.tags = ['Achieve', 'Press Room', 'Article Links']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Press Room - Article Links Validation', async () => {
        const pressRoomPage = new PressRoom()
        await pressRoomPage.navigate()
        await pressRoomPage.validateArticleLinks()
    })
})