/**
 * @author mhuang
 * @date 12-15-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveTCBBanner = require('../../../../pages/dotcom/tcb_banner/achieve_tcb_banner_page.js')

describe('TCB Banner - All Variations Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/14209330
        this.currentTest.testId = 14209330
        this.tags = ['TCB']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('TCB Banner, content and behavior test', async () => {
        const achieveConsentBanner = new AchieveTCBBanner()

        await achieveConsentBanner.validateBanner()
    })
})