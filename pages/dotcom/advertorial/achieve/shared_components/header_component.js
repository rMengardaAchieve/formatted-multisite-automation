/**
 * @author drodriguezFDR
 * @date 06-02-2025
*/

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const HomePageV2 = require('../../../home_v2/home_v2_page.js')
const MpEligibilityPage = require('../../../../external_sites/growth/mp_eligibility_page.js')
const MpProductPickerPage = require('../../../../external_sites/growth/e2e/mp_product_picker_page.js')
const urlData = require('../../../../../data/url_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')

class AchieveAdvertorialHeaderComponentPage {

    //Header locators
    get logo() { return { url: urlData.brand.achieve[environmentUtil.getEnvironment()], selector: $('[data-testid="achieve-header-logo"]') } }
    get getStartedBtn() { return $('[data-testid=header-get-started-button]') }

    //Texts and Labels

    //Methods
    async isDisplayed() {
        await this.logo.selector.waitForDisplayed()
        await this.getStartedBtn.waitForDisplayed()
    }

    async clickOnLogoAndGoToAchieveHomePage() {
        await this.isDisplayed()
        logger.log(`Logo URL: ${await (await this.logo.selector).getAttribute('href')}`)
        await this.logo.selector.waitForClickable()
        await this.logo.selector.click()
        return new HomePageV2()
    }

    async clickOnGetStartedAndGoToEligibilityPage() {
        await this.isDisplayed()
        await this.getStartedBtn.waitForClickable()
        await this.getStartedBtn.click()
        return new MpEligibilityPage()
    }

    async clickOnGetStartedAndGoToProductPickerPage() {
        await this.isDisplayed()
        await this.getStartedBtn.waitForClickable()
        await this.getStartedBtn.click()
        return new MpProductPickerPage()
    }

    async verifyHeaderLinks() {
        await this.isDisplayed()
        const getCurrentUrl = await browser.getUrl()
        const getStartedPage = await this.clickOnGetStartedAndGoToProductPickerPage()
        await getStartedPage.isDisplayed()

        //Going back
        await browser.url(getCurrentUrl)

        // Verifying logo behavior
        const dotcomHomepage = await this.clickOnLogoAndGoToAchieveHomePage()
        await dotcomHomepage.isDisplayed()

        //Going back
        await browser.url(getCurrentUrl)
    }
}

module.exports = AchieveAdvertorialHeaderComponentPage