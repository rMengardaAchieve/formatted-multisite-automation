/**
* @author mhuang
* @date 12-20-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')

class SharedFullFaqHero extends BasePage {
    get componentName() { return 'SharedFullFaqHero' }

    get heroTitle() { return $('[data-testid="hero-section-title"]') }
    get heroHeader() { return $('[data-testid="hero-section-header"]') }
    get heroContent() { return $('[data-testid="hero-section-content"]') }
    get heroButton() { return $('[data-testid="Contact us"]') }

    //CSS Style
    get heroTitleDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.smallMd) }
    get heroHeaderDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeBold) }
    get heroContentDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.mediumMd) }

    get heroTitleMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.smallMd) }
    get heroHeaderMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeBold) }
    get heroContentMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.mediumRg) }

    async validateContent() {
        await this.heroTitle.validateText(await this.getHeroTitleContent())
        await this.heroHeader.validateText(await this.getHeroHeaderContent())
        await this.heroContent.validateText(await this.getHeroContent())
    }

    async validateCTA() {
        let button = await this.getHeroButtonContent()
        await this.validateCtaButtonAndGoBack(await this.heroButton, button.href)
    }

    async validateSectionStyle() {
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep(
                'Validating hero title(Desktop) CSS',
                await this.getFontStyle(await this.heroTitle) == JSON.stringify(this.heroTitleDesktopCss))
            await browser.addStep(
                'Validating hero header(Desktop) CSS',
                await this.getFontStyle(await this.heroHeader) == JSON.stringify(this.heroHeaderDesktopCss))
            await browser.addStep(
                'Validating hero content(Desktop) CSS',
                await this.getFontStyle(await this.heroContent) == JSON.stringify(this.heroContentDesktopCss))
        } else {
            //Mobile
            await browser.addStep(
                'Validating hero header(Mobile) CSS',
                await this.getFontStyle(await this.heroHeader) == JSON.stringify(this.heroHeaderMobileCss))
            await browser.addStep(
                'Validating hero content(Mobile) CSS',
                await this.getFontStyle(await this.heroContent) == JSON.stringify(this.heroContentMobileCss))
        }

    }
}

module.exports = SharedFullFaqHero