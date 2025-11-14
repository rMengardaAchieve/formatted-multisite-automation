/**
* @author mhuang
* @date 02-27-2023
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')

class PartnersHero extends BasePage {
    // contentful db
    async eyebrowContent() { return await contentful.getEntryText('78l3nKMfwqFIb0CyyYRV2Z') }
    async titleContent() { return await contentful.getEntryText('1SJ9hsdtdRWFMDMpYhCw4j') }
    async copyContent() { return await contentful.getEntryText('21ugDpi1gT6N1UBFiZzTdi') }
    async buttonContent() { return await contentful.getEntryText('6xukHxz0SESY8qgNEdeXB4') }

    // element selectors
    get eyebrow() { return $('//h1') }
    get title() { return $('[data-testid="section-full-background-title"]') }
    get copy() { return $('[data-testid="section-full-background-subtitle"]') }
    get button() { return $('[data-testid="closer-fullbg-section"] a') }
    get buttonCopy() { return $('[data-testid="closer-fullbg-section"] a > p') }
    get partnersFormSection() { return $('[id="partners-section"]') }

    async validateContent() {
        await this.eyebrow.validateText((await this.eyebrowContent()).toUpperCase())
        await this.title.validateText(await this.titleContent())
        await this.copy.validateText(await this.copyContent())
        await this.buttonCopy.validateText((await this.buttonContent()).text)
    }

    async validateCTA() {
        await this.eyebrow.scrollIntoView()
        await this.button.click()
        browser.addStep('Validating hero button brought web browser to form section ', await this.partnersFormSection.isDisplayedInViewport())
    }
}

module.exports = PartnersHero