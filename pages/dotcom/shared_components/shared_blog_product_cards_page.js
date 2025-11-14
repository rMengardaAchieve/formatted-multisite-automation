/**
* @author mhuang
* @date 12-27-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
class SharedBlogProductCards extends BasePage {

    get componentName() { return 'SharedBlogProductCards' }

    get productCardContainerTitle() { return $('[data-testid="product-card-section"] [data-testid="title-divider-title"]') }
    get productCardContainerSubtitle() { return $('[data-testid="title-divider-subtitle"]') }
    get productCardsContainer() { return $('[data-testid="home-product-card-section-card-grid"]') }
    get productCards() { return $$('[data-testid="home-product-card-section-card-grid"] > div') }
    async getProductCardByIndex(index) { return $(`[data-testid="home-product-card-section-card-grid-item-${index}"]`) }
    async getProductCardTitle(productCardSelector) { return $(`${productCardSelector} > div > h3`) }
    async getProductCardText(productCardSelector) { return $(`${productCardSelector} > div > p`) }
    async getProductCardButton(productCardSelector) { return $(`${productCardSelector} > div > div > a`) }
    async getProductCardButtonText(productCardSelector) { return $(`${productCardSelector} > div > div > a > button > p`) }

    // CSS Styles
    get productCardContainerTitleCssDesktop() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeBold) }
    get productCardContainerTitleCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.mediumBold) }

    get productCardContainerSubtitleCssDesktop() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.smallRg) }
    get productCardContainerSubtitleCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    get productCardTitleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumMd) }
    get productCardTextCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    async validateContent() {
        await (await this.productCardsContainer).scrollIntoView({ block: 'center' })
        let productCardContent = await this.getProductCardContent()
        for (let i = 0; i < await this.productCards.length; i++) {
            let productCard = (await this.getProductCardByIndex(i)).selector
            await (await this.getProductCardTitle(productCard)).validateText(productCardContent[i].cardTitle)
            await (await this.getProductCardText(productCard)).validateText(productCardContent[i].cardText)
            await (await this.getProductCardButtonText(productCard)).validateText(productCardContent[i].buttonContent.text)
        }
    }

    async validateCTA() {
        if (await (await this.productCardsContainer).isExisting()) {
            await (await this.productCardsContainer).scrollIntoView({ block: 'center' })
            let productCardContent = await this.getProductCardContent()
            for (let i = 0; i < await this.productCards.length; i++) {
                let productCard = (await this.getProductCardByIndex(i)).selector
                await this.validateCtaButtonAndGoBack(await this.getProductCardButton(productCard), productCardContent[i].buttonContent.href)
            }
        }
    }

    async validateSectionStyle() {
        for (let i = 0; i < await this.productCards.length; i++) {
            let productCard = (await this.getProductCardByIndex(i)).selector
            await browser.addStep('Validating product card title (Desktop) CSS', await this.getFontStyle(await this.getProductCardTitle(productCard)) == JSON.stringify(this.productCardTitleCss))
            await browser.addStep('Validating product card text (Desktop) CSS', await this.getFontStyle(await this.getProductCardText(productCard)) == JSON.stringify(this.productCardTextCss))
        }

        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            //Desktop
            await browser.addStep('Validating container title (Desktop) CSS', await this.getFontStyle(await this.productCardContainerTitle) == JSON.stringify(this.productCardContainerTitleCssDesktop))
            await browser.addStep('Validating container subtitle (Desktop) CSS', await this.getFontStyle(await this.productCardContainerSubtitle) == JSON.stringify(this.productCardContainerSubtitleCssDesktop))
        } else {
            //Mobile
            await browser.addStep('Validating container title (Mobile) CSS', await this.getFontStyle(await this.productCardContainerTitle) == JSON.stringify(this.productCardContainerTitleCssMobile))
            await browser.addStep('Validating container subtitle (Mobile) CSS', await this.getFontStyle(await this.productCardContainerSubtitle) == JSON.stringify(this.productCardContainerSubtitleCssMobile))
        }
    }
}

module.exports = SharedBlogProductCards