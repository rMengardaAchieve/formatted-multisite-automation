/**
* @author mhuang
* @date 01-03-2022
*/

const SharedCloserStatement = require('./shared_closer_statement_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const cssPreset = require('../../../data/dotcom/css_preset_data.js')

class SharedBlogCloserStatement extends SharedCloserStatement {
    get componentName() { return 'SharedBlogCloserStatement' }

    // CSS Style
    get sectionBgCss() { return { 'background-color': cssData.colors.highlighBlue } }
    get titleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeBold) }
    get ctaBtnCss() { return cssPreset.buttons.blueBgWhiteColorSmall }

    async validateSectionStyle() {
        await browser.addStep('Validating section background', await this.getBackgroundStyle(await this.container) == JSON.stringify(this.sectionBgCss))
        await browser.addStep('Validating CTA CSS', await this.getBackgroundStyle(await this.getStartedBtn) == JSON.stringify(this.ctaBtnCss.bg))
        if (await (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280) {
            await browser.addStep('Validating title (Desktop) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleCss))
            await this.title.scrollIntoView({ block: 'center' })
            await browser.addStep('Validating CTA text (Desktop) CSS', await this.getFontStyle(await this.getStartedBtnText) == JSON.stringify(this.ctaBtnCss.btnTextDesktop))
        } else {
            await browser.addStep('Validating CTA text (Mobile) CSS', await this.getFontStyle(await this.getStartedBtnText) == JSON.stringify(this.ctaBtnCss.btnText))
        }
    }
}

module.exports = SharedBlogCloserStatement