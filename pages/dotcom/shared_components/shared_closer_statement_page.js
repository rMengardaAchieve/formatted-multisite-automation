/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')
const cssData = require('../../../data/dotcom/css_data.js')
const cssPreset = require('../../../data/dotcom/css_preset_data.js')

class SharedCloserStatement extends BasePage {
    get componentName() { return 'SharedCloserStatement' }

    get container() { return $('[data-testid="closer-statement-section"]') }
    getTitleContainer() { return '[data-testid="closer-statement-text-container"]' }
    get title() { return $(`${this.getTitleContainer()} h2, ${this.getTitleContainer()} h3, ${this.getTitleContainer()} > p`) }
    getStartedElement() { return '//button[contains(@data-testid,"closer-statement-text-area-cta-button") or contains(@data-testid,"closer-statment-button")]/parent::a' }
    get getStartedBtn() { return $('//button[contains(@data-testid,"closer-statement-text-area-cta-button") or contains(@data-testid,"closer-statment-button")]') }
    get getStartedLink() { return $(`${this.getStartedElement()}`) }
    get getStartedBtnText() { return $('[data-testid="closer-statement-button-text"]') }
    get callAlternative() { return $('[data-testid="closer-statement-text-area-alt-cta"]') }
    get closerStatementImg() { return $('[data-testid="closer-statement-image"]') }

    //CSS Style
    get sectionBgCss() { return { 'background-color': cssData.colors.mainBlue } }
    get titleCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.largeBold) }
    get ctaBtnCss() { return cssPreset.buttons.whiteBgBlueColor }

    //Default Contentful Ids
    get getCloserTitleEntryID() { return 'WXRsBCwTUlsbI8z0e2r0D' } //This id is Before change this id, verify how many pages are using this contentful id.

    //Contents    
    async getTitleText() { return await contentful.getEntryText(this.getCloserTitleEntryID) }
    async getStartedTitleContent() { return await contentful.getEntryText(this.getCloserTitleEntryID) }
    async getStartedContent() { return await contentful.getEntryText(this.getCloserButtonEntryID) }
    get callAlternativeText() { return 'Or call us 800-123-4567' }

    //Method
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    async validateContent(hasAltText = false) {
        await this.isDisplayed()

        await this.title.validateText(await this.getStartedTitleContent())
        if (hasAltText) await this.callAlternative.validateText(this.callAlternativeText)
        const getStartedContent = await this.getStartedContent()
        await this.getStartedBtnText.validateText(getStartedContent.text)
        await this.getStartedLink.validateHref(getStartedContent.href)
    }

    async validateCloserStatementCTA() {
        await this.getStartedLink.waitForDisplayed()
        await this.getStartedLink.click()
        //TBD HREF
        await browser.waitForUrl(await this.getStartedContent().href)
    }

    async validateSectionStyle() {
        await (await this.container).scrollIntoView({ block: 'center', inline: 'center' })
        await browser.addStep('Validating section background', await this.getBackgroundStyle(await this.container) == JSON.stringify(this.sectionBgCss))
        await browser.addStep('Validating CTA CSS', await this.getBackgroundStyle(await this.getStartedBtn) == JSON.stringify(this.ctaBtnCss.bg))
        await browser.addStep('Validating title CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleCss))
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep('Validating CTA text(Desktop) CSS', await this.getFontStyle(await this.getStartedBtnText) == JSON.stringify(this.ctaBtnCss.btnTextDesktop))
        } else {
            //Mobile
            await browser.addStep('Validating CTA text(Mobile) CSS', await this.getFontStyle(await this.getStartedBtnText) == JSON.stringify(this.ctaBtnCss.btnText))
        }
    }

    async validateCTA() {
        await this.title.waitForDisplayed()
        await this.getStartedLink.waitForDisplayed()
        const getStartedContent = await this.getStartedContent()

        await this.getStartedLink.validateHref(getStartedContent.href)
        await this.validateCtaButtonAndGoBack(await this.getStartedLink, getStartedContent.href)
    }
}

module.exports = SharedCloserStatement
