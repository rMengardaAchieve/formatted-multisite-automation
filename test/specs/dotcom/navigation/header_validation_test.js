/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const HomePageV2 = require('../../../../pages/dotcom/home_v2/home_v2_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Header Content Test', function () {

    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2011414
        this.currentTest.testId = 2011414
        this.tags = ['Achieve', 'regression', 'sanity', 'header', 'header_desktop']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Header Content Validation', async () => {

        const homePageV2Page = await new HomePageV2()
        await homePageV2Page.navigate()
        await homePageV2Page.isDisplayed()
        await homePageV2Page.headerComponent.validateHeader()
    })
})