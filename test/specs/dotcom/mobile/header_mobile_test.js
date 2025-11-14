/**
 * @author mhuang
 * @date 01-10-2024
*/

const HomePageV2 = require('../../../../pages/dotcom/home_v2/home_v2_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Header Mobile Validation Test', function () {

    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8494087
        this.currentTest.testId = 8494087
        this.tags = ['Achieve', 'regression', 'sanity', 'header', 'header_mobile', 'mobile']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Header Mobile Validation', async () => {

        const homePage = new HomePageV2()
        await homePage.navigate()
        await homePage.headerComponent.validateMobileHeader()
    })
})