/**
 * @author mhuang
 * @date 11-28-2022
*/
const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful')
const cssData = require('../../../data/dotcom/css_data.js')
class ContactUsConnect extends BasePage {

    get title() { return $('[data-testid="title-divider-title"]') }
    get subTitles() { return $$('[data-testid="title-divider-subtitle"]') }
    get phone() { return $('[data-testid="card-subtitle"]') }

    // Text
    async getTitleContent() { return await contentful.getEntryText('1WVJnETP7tQKbMaKvdshbI') }
    async getSubTitlesContent() { return await contentful.getEntryText('3i4DO1N19IBJ7x4qEVHHfg') }
    get phoneContent() { return '1-800-920-0045' }

    // CSS Styles
    get titleCssDesktop() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeMd) }
    get titleCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumBold) }
    get subTitleCssDesktop() { return Object.assign({ color: cssData.colors.black }, { ...cssData.globalTypo.display.smallRg, 'font-weight': '300' }) }
    get subTitleCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }
    get phoneCssDesktop() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumMd) }
    get phoneCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.largeRg) }

    //Methods
    async validateContent() {
        await this.title.validateText(await this.getTitleContent())
        let subTitlesContent = await this.getSubTitlesContent()

        for (let i = 0; i < await this.subTitles.length; i++) {
            await this.subTitles[i].validateText(subTitlesContent[i])
        }

        await this.phone.validateText(this.phoneContent)
    }

    async validateSectionStyle() {
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep('Validating Title (Desktop) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleCssDesktop))
            for (let i = 0; i < await this.subTitles.length; i++) {
                await browser.addStep('Validating Subtitle (Desktop) CSS', await this.getFontStyle(await this.subTitles[i]) == JSON.stringify(this.subTitleCssDesktop))
            }
            await browser.addStep('Validating Phone (Desktop) CSS', await this.getFontStyle(await this.phone) == JSON.stringify(this.phoneCssDesktop))
        } else {
            //Mobile
            await browser.addStep('Validating Title (Mobile) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleCssMobile))
            for (let i = 0; i < await this.subTitles.length; i++) {
                await browser.addStep('Validating Subtitle (Mobile) CSS', await this.getFontStyle(await this.subTitles[i]) == JSON.stringify(this.subTitleCssMobile))
            }
            await browser.addStep('Validating Phone (Mobile) CSS', await this.getFontStyle(await this.phone) == JSON.stringify(this.phoneCssMobile))
        }
    }
}

module.exports = ContactUsConnect