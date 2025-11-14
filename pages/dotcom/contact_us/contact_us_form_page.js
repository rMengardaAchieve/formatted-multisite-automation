/**
 * @author mhuang
 * @date 11-28-2022
*/
const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful')
const cssData = require('../../../data/dotcom/css_data.js')
class ContactUsForm extends BasePage {

    get emailFormTitle() { return $('[data-testid="email-form-title"]') }
    get emailFormSelector() { return $('div[aria-haspopup="listbox"]') }
    get emailFormSelectorOption() { return $('div[aria-haspopup="listbox"] > p') }

    // Text
    async getEmailFormContent() { return await contentful.getEntryText('5iKEAznec2xrc8tUMtauZJ') }

    // CSS Styles
    get emailFormTitleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeBold) }
    get emailFormSelectorCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.largeRg) }

    //Methods
    async validateContent() {
        await browser.waitForPageToLoad()

        let emailFormContent = await this.getEmailFormContent()
        await this.emailFormTitle.validateText(emailFormContent.title)

        await this.clickWithFallback(this.emailFormSelector)
        await browser.keys(['Enter'])
        await this.emailFormSelectorOption.validateText(emailFormContent.mailTopics[0].topic)

        for (let i = 1; i < emailFormContent.mailTopics.length; i++) {
            await this.clickWithFallback(this.emailFormSelector)
            await browser.keys(['Down arrow', 'Enter'])
            await this.emailFormSelectorOption.validateText(emailFormContent.mailTopics[i].topic)
        }
    }

    async validateSectionStyle() {
        await browser.waitForPageToLoad()
        await browser.addStep('Validating Email Form Title CSS', await this.getFontStyle(await this.emailFormTitle) == JSON.stringify(this.emailFormTitleCss))
        let emailFormContent = await this.getEmailFormContent()
        await this.clickWithFallback(this.emailFormSelector)
        await browser.keys(['Enter'])
        await browser.addStep('Validating Email Form Selector CSS', await this.getFontStyle(await this.emailFormSelectorOption) == JSON.stringify(this.emailFormSelectorCss))

        for (let i = 1; i < emailFormContent.mailTopics.length; i++) {
            await this.clickWithFallback(this.emailFormSelector)
            await browser.keys(['Down arrow', 'Enter'])
            await browser.addStep('Validating Email Form Selector CSS', await this.getFontStyle(await this.emailFormSelectorOption) == JSON.stringify(this.emailFormSelectorCss))
        }
    }
}

module.exports = ContactUsForm