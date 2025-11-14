/**
 * @author mhuang
 * @date 10-21-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const contentful = require('../../../utils/contentful.js')
const utils = require('../../../utils/utils.js')

class MSIntro extends BasePage {
    get preHeading() { return $('p[data-testid="member-stories-image-grid-pre-heading"]') }
    get heading() { return $('[data-testid="member-stories-image-grid-heading"]') }
    get subHeading() { return $$('p[data-testid="member-stories-image-grid-sub-heading"]') }
    get mainCopy() { return $('p[data-testid="member-stories-image-grid-main-copy"]') }

    //Content
    async getPreHeadingText() { return await contentful.getEntryText('7evWKXq8O0ovzUytialBpX') }
    async getHeadingText() { return await contentful.getEntryText('1asxpaadcFLlrSS82wm9Fb') }
    async getSubHeadingText() { return await contentful.getEntryText('2jRF5wLcJqsLRsBUPqb66O') }
    async getMainCopyText() { return await contentful.getEntryText('pU2W9nNimbAqfbPwqBLrd') }

    // CSS Styles Desktop
    get preHeadingDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumMd) }
    get headingDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.xlargeBold) }
    get mainCopyDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    // CSS Styles Mobile
    get headingMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.largeBold) }

    async validateContent() {
        let subheadingText = await this.getSubHeadingText()

        await this.preHeading.validateText(await this.getPreHeadingText())
        await this.heading.validateText(await this.getHeadingText())
        await this.subHeading[0].validateText(utils.removeAdditionalSpacing(subheadingText[0]))
        await this.subHeading[1].validateText(utils.removeAdditionalSpacing(subheadingText[1]))
        await this.mainCopy.validateText(utils.removeAdditionalSpacing(await this.getMainCopyText()))
    }

    async validateSectionStyle() {
        await browser.waitForPageToLoad()
        await browser.addStep('Validating Pre Heading CSS', await this.getFontStyle(await this.preHeading) == JSON.stringify(this.preHeadingDesktopCss))
        await browser.addStep('Validating Main Copy CSS', await this.getFontStyle(await this.mainCopy) == JSON.stringify(this.mainCopyDesktopCss))
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep('Validating Heading(Desktop) CSS', await this.getFontStyle(await this.heading) == JSON.stringify(this.headingDesktopCss))
        } else {
            //Mobile
            await browser.addStep('Validating Heading(Mobile) CSS', await this.getFontStyle(await this.heading) == JSON.stringify(this.headingMobileCss))
        }
    }
}

module.exports = MSIntro