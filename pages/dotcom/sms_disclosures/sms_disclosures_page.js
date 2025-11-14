/**
 * @author mhuang
 * @date 11-11-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')

class SMSDisclosuresPage extends BasePage {

    get pagePath() { return '/sms-disclosures' }
    get pageInfo() {
        return {
            title: 'SMS Disclosures | Achieve'
        }
    }

    get header() { return $('h1') }
    get h2headers() { return $$('h2') }

    // Text
    get headerText() { return 'SMS Disclosures' }
    get h2headerText() {
        return ['Important Information About Your Debt', 'California Residents', 'Massachusetts Residents', 'Minnesota Residents']
    }

    //CSS Style
    get headerCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.xlargeMd) }
    get h2HeaderCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeMd) }

    //Methods
    async validateStaticContent() {
        await this.header.validateText(this.headerText)
        let i = 0
        for (const element of await this.h2headers) {
            await element.validateText(this.h2headerText[i++])
        }
    }

    async validateCssStyle() {
        await (await this.header).waitForDisplayed()
        await browser.addStep('Validating title CSS', await this.getFontStyle(await this.header) == JSON.stringify(this.headerCss))
        for (const elem of await this.h2headers) {
            await browser.addStep(`Validating ${elem.selector} with ${JSON.stringify(this.h2HeaderCss)}`, await this.getFontStyle(elem) == JSON.stringify(this.h2HeaderCss))
        }
    }
}

module.exports = SMSDisclosuresPage