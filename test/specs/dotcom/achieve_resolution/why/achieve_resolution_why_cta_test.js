/**
 * @author mhuang
 * @date 11-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionWhy = require('../../../../../pages/dotcom/achieve_resolution/why/ar_why_page.js')

describe('Validate Achieve Resolution Why - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/6554558
        this.currentTest.testId = 6554558
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - Why', 'CTA', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution Why  - CTA Validation', async () => {
        const achieveResolutionWhy = new AchieveResolutionWhy()
        await achieveResolutionWhy.navigate()
        await achieveResolutionWhy.pageIsDisplayed()
        await achieveResolutionWhy.validateCTA()
    })
})