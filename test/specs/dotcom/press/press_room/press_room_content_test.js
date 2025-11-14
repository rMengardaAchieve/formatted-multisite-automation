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
    describe('Validate Press Room static content', function () {
        this.retries(1)

        beforeEach(async function () {
            // https://ffn.testrail.io/index.php?/cases/view/2710078
            this.currentTest.testId = 2710078
            this.tags = ['Achieve', 'content', 'press']

            if (this.currentTest._currentRetry != 0) {
                logger.log(`Retrying ${this.test.title}`)
                await browser.reloadSession()
            }
        })

        it('Press Room - Text Content validation', async () => {
            const pressRoomPage = new PressRoom()
            await pressRoomPage.navigate()
            await pressRoomPage.validateStaticContent()
        })
    })
}