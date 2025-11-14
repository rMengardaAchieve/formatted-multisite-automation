/**
 * @author mhuang
 * @date 11-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionHow = require('../../../../../pages/dotcom/achieve_resolution/how/ar_how_page.js')

describe('Validate Achieve Resolution How - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/6554557
        this.currentTest.testId = 6554557
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - How', 'CTA', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution How  - CTA Validation', async () => {
        const achieveResolutionHow = new AchieveResolutionHow()
        await achieveResolutionHow.navigate()
        await achieveResolutionHow.isDisplayed()
        await achieveResolutionHow.validateCTA()
    })
})