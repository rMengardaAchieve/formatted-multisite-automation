/**
 * @author drodriguezFDR
 * @date 09-07-2022
*/

const PressRoom = require('../../../../../pages/dotcom/press/press_room/press_room_page.js')
const launchDarkly = require('../../../../../utils/launch_darkly.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

/* If condition will be removed after release 1.0 (09/22) and will be replaced using LaunchDarkly parameters
   Spec will be skipped if Flag is false */
if (launchDarkly.isSectionEnabled('press')) {
    describe('Press Room structure validation', function () {
        this.retries(1)

        beforeEach(async function () {
            // https://ffn.testrail.io/index.php?/cases/view/2710080
            this.currentTest.testId = 2710080
            this.tags = ['Achieve', 'structure', 'press']

            if (this.currentTest._currentRetry != 0) {
                logger.log(`Retrying ${this.test.title}`)
                await browser.reloadSession()
            }
        })

        it('Press Room - Page structure test', async () => {
            const pressRoomPage = new PressRoom()
            await pressRoomPage.navigate()
            await pressRoomPage.validatePageStructure(false)
        })
    })
}