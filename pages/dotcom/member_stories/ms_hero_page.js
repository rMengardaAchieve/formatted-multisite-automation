/**
 * @author mhuang
 * @date 10-21-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const contentful = require('../../../utils/contentful.js')

class MSHero extends BasePage {
    get title() { return $('[data-testid="hero-section-title"]') }
    async getTitleText() { return await contentful.getEntryText('yzBoRQC8GcskRsKOWgR6W') }
    get headerTitle() { return $('[data-testid="hero-section-header"]') }
    async getHeaderText() { return await contentful.getEntryText('67SccvDkKS8iAR0ltLjBhB') }

    get paragraphContent() { return $('[data-testid="hero-section-content"]') }
    async getParagraphText() { return await contentful.getEntryText('4JIqVBjo0aoDHqnVykjKMY') }

    get buttonContent() { return $('[data-testid="hero-section-content"] [data-testid="video-dialog-button"] > :nth-child(1)') }
    get buttonText() { return ('Watch the story') }
    get videoCtaButton() { return $('p[data-testid="hero-section-content"] button') }
    get videoIFrame() { return $('[data-testid="iframe-container"] iframe[title="YouTube video player"]') }
    get videoIFrameExitButton() { return $('button[data-testid="icon-button"]') }
    get iFrameVideoLink() { return ('https://www.youtube.com/embed/EjV8__3ww6c') }

    // CSS Styles
    get titleDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.mediumMd) }
    get headerDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeBold) }
    get paragraphDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.body.largeMd) }

    get titleMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.mediumMd) }
    get headerMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeBold) }
    get paragraphMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.body.largeRg) }

    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    async validateContent() {
        await this.title.validateText(await this.getTitleText())
        await this.headerTitle.validateText(await this.getHeaderText())
        await this.paragraphContent.validateText((await this.getParagraphText())[0])
        await this.buttonContent.validateText(this.buttonText)
    }

    async validateCTA() {
        await this.videoCtaButton.waitForDisplayed()
        await this.videoCtaButton.click()
        await this.validateVideoCtaAndVideoFrame(await this.videoIFrame, await this.videoIFrameExitButton, this.iFrameVideoLink)
    }

    async validateSectionStyle() {
        await browser.waitForPageToLoad()
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep(
                'Validating title CSS',
                await this.getFontStyle(await this.title) == JSON.stringify(this.titleDesktopCss))
            await browser.addStep(
                'Validating header CSS',
                await this.getFontStyle(await this.headerTitle) == JSON.stringify(this.headerDesktopCss))
            await browser.addStep(
                'Validating content CSS',
                await this.getFontStyle(await this.paragraphContent) == JSON.stringify(this.paragraphDesktopCss))
        } else {
            //Mobile
            await browser.addStep(
                'Validating header CSS',
                await this.getFontStyle(await this.headerTitle) == JSON.stringify(this.headerMobileCss))
            await browser.addStep(
                'Validating content CSS',
                await this.getFontStyle(await this.paragraphContent) == JSON.stringify(this.paragraphMobileCss))
        }
    }
}

module.exports = MSHero