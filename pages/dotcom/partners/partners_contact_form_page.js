/**
* @author mhuang
* @date 02-27-2023
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')

class PartnersForm extends BasePage {
    // contentful db
    async headerContent() { return await contentful.getEntryText('4ACLs9XMhYnOY7U22fzJRg') }
    async titleContent() { return await contentful.getEntryText('6LU6Epst1eri6hGWtoTj4X') }
    async subtitleContent() { return await contentful.getEntryText('7DwxWxzq5QGV6XycB43y7s') }

    // element selectors
    get header() { return $('[data-testid="partners-section-header"]') }
    get title() { return $('[data-testid="partners-section-title"]') }
    get subtitle() { return $('[data-testid="partners-section-subtitle"]') }
    get formFieldTitles() { return $$('[data-testid="form-input-label"]') }
    get formButton() { return $('[data-testid="partners-section-form"] button') }
    get formButtonText() { return $('[data-testid="partners-section-form"] button > p') }

    // Text Content
    get formFieldTitleContent() {
        return (
            [
                'First Name', 'Last Name', 'Company', 'Company Email', 'Title', 'Phone Number', 'Message'
            ]
        )
    }
    get buttonText() { return 'Send message' }

    async validateContent() {
        await this.header.scrollIntoView()
        await this.header.validateText((await this.headerContent())[0].toUpperCase())
        await this.title.validateText(await this.titleContent())
        await this.subtitle.validateText(await this.subtitleContent())

        let i = 0
        for (const elem of await this.formFieldTitles) {
            await elem.validateText(this.formFieldTitleContent[i++])
        }

        await this.formButtonText.validateText(this.buttonText)
    }

}

module.exports = PartnersForm
