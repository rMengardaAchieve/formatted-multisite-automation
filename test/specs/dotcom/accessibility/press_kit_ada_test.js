/**
 * @author drodriguezFDR
 * @date 09-13-2022
*/

const PressKit = require('../../../../pages/dotcom/press/press_kit/press_kit_page.js')
const launchDarkly = require('../../../../utils/launch_darkly.js')

/* If condition will be removed after release 1.0 (09/22) and will be replaced using LaunchDarkly parameters
   Spec will be skipped if Flag is false */
if (launchDarkly.isSectionEnabled('press')) {
    describe('Validate ADA in Press Kit Page', function () {

        beforeEach(async function () {
            // https://ffn.testrail.io/index.php?/cases/view/2825218
            this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
            this.currentTest.testId = 2825218
            this.tags = ['achieve', 'ada', 'accessibility']
        })

        it('Press Kit - Accessibility Test', async () => {
            const pressKitPage = new PressKit()
            await pressKitPage.navigate()
            await pressKitPage.runAccessibilityTest()
        })
    })
}