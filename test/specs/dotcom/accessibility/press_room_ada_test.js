/**
 * @author drodriguezFDR
 * @date 09-07-2022
*/

const PressRoom = require('../../../../pages/dotcom/press/press_room/press_room_page.js')
const launchDarkly = require('../../../../utils/launch_darkly.js')

/* If condition will be removed after release 1.0 (09/22) and will be replaced using LaunchDarkly parameters
   Spec will be skipped if Flag is false */
if (launchDarkly.isSectionEnabled('press')) {
    describe('Validate ADA in Press Room Page', function () {

        beforeEach(async function () {
            // https://ffn.testrail.io/index.php?/cases/view/2710081
            this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
            this.currentTest.testId = 2710081
            this.tags = ['achieve', 'ada', 'accessibility']
        })

        it('Press Room - Accessibility Test', async () => {
            const pressRoomPage = new PressRoom()
            await pressRoomPage.navigate()
            await pressRoomPage.runAccessibilityTest()
        })
    })

}