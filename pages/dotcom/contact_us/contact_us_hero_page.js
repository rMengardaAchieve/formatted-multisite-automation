/**
 * @author mhuang
 * @date 11-28-2022
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful')
const cssData = require('../../../data/dotcom/css_data.js')
class ContactUsHero extends BasePage {

    get heroHeader() { return $('h1') }
    get heroContent() { return $('[data-testid="hero-section-content"]') }
    get heroButton() { return $('[data-testid="HeroSection_section"] a') }
    get heroButtonText() { return $('[data-testid="HeroSection_section"] a > p') }
    get footerLogo() { return $('[data-testid="achieve-logo"]') }
    get closerButton() { return $('[data-testid="closer-statement-button-text"]') }
    // Text
    async getHeaderText() { return await contentful.getEntryText('vQdy2K1w0zcHoQxPFcMJu') }
    async getContentText() { return await contentful.getEntryText('7lAS5kbkNBL35HW9JqIAjf') }
    async getButtonInfo() { return await contentful.getEntryText('Ze8TMELKiqcuyZXNnLfgw') }

    // CSS Styles
    get heroHeaderCssDesktop() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeBold) }
    get heroHeaderCssMobile() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeBold) }
    get heroContentCssDesktop() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.mediumMd) }
    get heroContentCssMobile() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.mediumRg) }

    //Methods
    async isDisplayed() {
        await this.heroContent.waitForExist()
        await this.heroContent.waitForDisplayed()
    }

    async validateContent() {
        await browser.waitForPageToLoad()
        await this.heroHeader.validateText(await this.getHeaderText())
        await this.heroContent.validateText(await this.getContentText())

        let buttonInfo = await this.getButtonInfo()
        await this.heroButtonText.validateText(buttonInfo.text)
        await this.heroButton.validateHref(buttonInfo.href)
    }

    async validateCta() {
        await browser.waitForPageToLoad()
        await this.heroButton.click()
        await expect(await this.closerButton).toBeDisplayedInViewport()
    }

    async validateSectionStyle() {
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep(
                'Validating Hero Header (Desktop) CSS',
                await this.getFontStyle(await this.heroHeader) == JSON.stringify(this.heroHeaderCssDesktop))
            await browser.addStep(
                'Validating Hero Content (Desktop) CSS',
                await this.getFontStyle(await this.heroContent) == JSON.stringify(this.heroContentCssDesktop))
        } else {
            //Mobile
            await browser.addStep(
                'Validating Hero Header (Mobile) CSS',
                await this.getFontStyle(await this.heroHeader) == JSON.stringify(this.heroHeaderCssMobile))
            await browser.addStep(
                'Validating Hero Content (Mobile) CSS',
                await this.getFontStyle(await this.heroContent) == JSON.stringify(this.heroContentCssMobile))
        }
    }
}

module.exports = ContactUsHero