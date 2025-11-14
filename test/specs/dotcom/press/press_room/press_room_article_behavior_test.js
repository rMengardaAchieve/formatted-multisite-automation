/**
 * @author mhuang
 * @date 01-10-2023
*/

const PressRoom = require('../../../../../pages/dotcom/press/press_room/press_room_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Press Room static content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3729431
        this.currentTest.testId = 3729431
        this.tags = ['Achieve', 'content', 'press']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Press Room - Text Content validation', async () => {
        const pressRoomPage = new PressRoom()
        await pressRoomPage.navigate()
        await pressRoomPage.isDisplayed()
        await pressRoomPage.validateNewsArticleOpeningBehavior()

    })
})
