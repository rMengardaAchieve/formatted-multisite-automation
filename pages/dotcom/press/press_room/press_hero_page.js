/**
 * @author mhuang
 * @date 10-31-2022
*/

const BasePage = require('../../dotcom_base_page.js')
const contentful = require('../../../../utils/contentful.js')

class PressHero extends BasePage {
    get eyeBrowTitle() { return $('[data-testid="hero-section-title"]') }
    async getEyeBrowTitleText() { return await contentful.getEntryText('3HDKEGaD8CharzjnGwxEvp') }

    get title() { return $('[data-testid="hero-section-header"]') }
    async getTitleText() { return await contentful.getEntryText('nK8HCTHmnrIRHFUccA7ZS') }

    get subTitle() { return $('[data-testid="hero-section-content"]') }
    async getSubTitleText() { return await contentful.getEntryText('377RLPwAU7IsduqwQyV3tM') }

    get subTitleEmail() { return ('a[data-testid="press-hero-sub-title-text"]') }
    get subTitleEmailText() { return ('mailto:press@achieve.com') }
    get ctaContent() { return $('[data-testid="HeroSection_section"] a > p') }
    async getCtaText() { return await contentful.getEntryText('4SJu2dN7nbiOeATOOmWSjN') }

    get heroCTA() { return $('[data-testid="press-hero-cta"]') }

    async isDisplayed() {
        this.eyeBrowTitle.waitForExist()
        this.eyeBrowTitle.waitForDisplayed()
    }

    async validateContent() {
        await this.eyeBrowTitle.validateText(await this.getEyeBrowTitleText())
        await this.title.validateText((await this.getTitleText())[0])
        await this.subTitle.validateText((await this.getSubTitleText()).toString().trim())
        await this.ctaContent.validateText((await this.getCtaText()).text)
    }

    async validateCTA() {

    }
}

module.exports = PressHero