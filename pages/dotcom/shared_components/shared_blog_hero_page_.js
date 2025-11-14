/**
* @author mhuang
* @date 09-16-2024
*/

const css_data = require('../../../data/dotcom/css_data.js')
const BasePage = require('../dotcom_base_page.js')

class SharedArticleHero extends BasePage {
    get componentName() { return 'SharedArticleHero' }

    // Article Hero Section
    get articleHeroSection() { return $('[data-testid="article-hero-section"]') }
    get articleHeroImageContainer() { return $('[data-testid="article-hero-image-container"]') }
    get articleHeroImage() { return $('[data-testid="article-hero-image"]') }
    get articleHeroEyebrow() { return $('[data-testid="article-hero-eyebrow-link-text"]') }
    get articleHeroTitle() { return $('[data-testid="article-hero-title-link-text"]') }
    get articleHeroHook() { return $('[data-testid="article-hero-hook"]') }

    // Author Section
    get articleHeroAuthorContainer() { return $('[data-testid="author-container"]') }
    get authorViewProfileLink() { return $('[data-testid="author-view-profile-link"]') }
    get authorName() { return $('[data-testid="author-name"]') }
    get authorRole() { return $('[data-testid="author-role-text"]') }

    // Related Articles Section
    get articleHeroRelatedContainer() { return $('[data-testid="article-hero-related-card-container"]') }
    get relatedContainerTitle() { return $('[data-testid="related-card-title-text"]') }

    // CSS
    get articleHeroTitleCssDesktop() { return Object.assign({ color: css_data.colors.trueBlack }, css_data.globalTypo.heading.largeBold) }
    get articleHeroTitleCssMobile() { return Object.assign({ color: css_data.colors.trueBlack }, css_data.globalTypo.heading.mediumBold) }

    async isDisplayed() {
        await this.articleHeroTitle.waitForExist()
        await this.articleHeroTitle.waitForDisplayed()
        await this.articleHeroImageContainer.waitForDisplayed()
        await this.articleHeroImage.waitForDisplayed()
    }

    async validateContent() {
        await this.heroTitle.validateText(await this.getHeroTitleContent())
        await this.heroHeader.validateText(await this.getHeroHeaderContent())
        await this.heroContent.validateText(await this.getHeroContent())
    }

    async validateSectionStyle() {
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep('Validating hero title (Desktop) CSS', await this.getFontStyle(await this.articleHeroTitle) == JSON.stringify(this.articleHeroTitleCssDesktop))
        } else {
            //Mobile
            await browser.addStep('Validating hero header (Mobile) CSS', await this.getFontStyle(await this.articleHeroTitle) == JSON.stringify(this.articleHeroTitleCssMobile))
        }
    }
}

module.exports = SharedArticleHero