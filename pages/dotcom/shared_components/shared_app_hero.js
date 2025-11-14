/**
* @author mhuang
* @date 02-07-2023
*/

const BasePage = require('../dotcom_base_page.js')

class SharedAppHero extends BasePage {
    get componentName() { return 'SharedAppHero' }

    // element selectors
    get eyebrow() { return $('//h1') }
    get title() { return $('[data-testid="molo-hero-title"]') }
    get copy() { return $('[data-testid="molo-hero-copy"]') }
    get appleButton() { return $('[data-testid="molo-hero-section"] [data-testid="apple-app-store-btn"]') }
    get googleButton() { return $('[data-testid="molo-hero-section"] [data-testid="google-app-store-btn"') }

    async validateContent() {
        await this.eyebrow.validateText(await this.eyebrowContent())
        await this.title.validateText(await this.titleContent())
        await this.copy.validateText(await this.copyContent())
    }

    async validateCTA() {
        await (await this.eyebrow).scrollIntoView({ block: 'center' })
        await this.validateCtaButtonAndGoBack(this.appleButton, this.appleLink)
        await this.validateCtaButtonAndGoBack(this.googleButton, this.googleLink)
    }
}

module.exports = SharedAppHero