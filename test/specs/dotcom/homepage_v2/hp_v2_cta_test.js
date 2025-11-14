/**
 * @author mhuang
 * @date 11-27-2023
*/

const HomePageV2 = require('../../../../pages/dotcom/home_v2/home_v2_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Home Page V2 - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5618' // Keeping for flaky test reference.
        // https://ffn.testrail.io/index.php?/cases/view/6553451
        this.currentTest.testId = 6553451
        this.tags = ['Achieve', 'Home Page V2', 'CTA', 'flaky_test']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home V2 Page - CTA Validation', async () => {
        const homeV2Page = new HomePageV2()
        await homeV2Page.navigate()
        await homeV2Page.isDisplayed()
        await homeV2Page.validateCTA()
    })
})