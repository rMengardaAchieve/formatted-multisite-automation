/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const contentful = require('../../../utils/contentful.js')

class SharedUserProblem extends BasePage {
    get componentName() { return 'SharedUserProblem' }

    get hasSubtitle() { return true }
    get userProblemContainer() { return $('(//section[contains(@class,"ProblemStatement_section")])') }

    get title() { return $('[data-testid="problem-statement-title-text"]:nth-of-type(1)') }
    get titleNewLine() { return $('[data-testid="problem-statement-title-text"]:nth-of-type(2)') }
    get text() { return $('[data-testid="problem-statement-subtitle-text"]') }

    //CSS Style
    get sectionBgCss() { return { 'background-color': cssData.colors.mainBlue } }
    get titleDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.largeBold) }
    get titleMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.largeBold) }
    get textDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.smallMd) }
    get textMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.smallMd) }

    //Contentful Getter
    async getUserProblemText() { return await contentful.getEntryText(this.userProblemTextContentfulId) }
    async getUserProblemSubtitle() { return await contentful.getEntryText(this.userProblemSubtitleContentfulId) }

    //Method
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    async validateContent() {
        await this.isDisplayed()

        await this.title.validateText((await this.getUserProblemText()).toString().trim())
        if (this.hasSubtitle) await this.text.validateText(await this.getUserProblemSubtitle())
    }

    async validateSectionStyle() {
        await this.title.waitForDisplayed()
        await browser.addStep('Validating section background', await this.getBackgroundStyle(await this.userProblemContainer) == JSON.stringify(this.sectionBgCss))
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width900) {
            //Desktop
            await browser.addStep('Validating title(Desktop) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleDesktopCss))
            if (this.hasSubtitle) await browser.addStep('Validating text(Desktop) CSS', await this.getFontStyle(await this.text) == JSON.stringify(this.textDesktopCss))
        } else {
            //Mobile
            await browser.addStep('Validating title(Mobile) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleMobileCss))
            if (this.hasSubtitle) await browser.addStep('Validating text(Mobile) CSS', await this.getFontStyle(await this.text) == JSON.stringify(this.textMobileCss))
        }
    }
}

module.exports = SharedUserProblem