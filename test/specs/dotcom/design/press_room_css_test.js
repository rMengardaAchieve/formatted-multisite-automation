/**
 * @author drodriguezFDR
 * @date 08-26-2022
*/

const PressRoomPage = require('../../../../pages/dotcom/press/press_room/press_room_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Press Room style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2710079
        this.currentTest.testId = 2710079
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Press Room CSS style', async () => {
        const pressRoomPage = new PressRoomPage()
        await pressRoomPage.navigate()
        await pressRoomPage.validateCssStyle()
    })
})