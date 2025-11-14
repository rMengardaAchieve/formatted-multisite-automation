/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const BasePage = require('../dotcom_base_page.js')

class SharedProductCards extends BasePage {
    get componentName() { return 'SharedProductCards' }

    get eyebrow() { return $('[data-testid="product-card-section"] [data-testid="title-divider-eyebrow"]') }
    get title() { return $('[data-testid="product-card-section"] [data-testid="title-divider-title"]') }
    get productCards() { return $$('[data-testid*="home-product-card-section-card-grid-item"]') }

    getProductCardEyebrowByIndex(index) { return $(`[data-testid="home-product-card-section-card-grid-item-${index}"] [data-testid="product-card-eyebrow"]`) }
    getProductCardTitleByIndex(index) { return $(`[data-testid="home-product-card-section-card-grid-item-${index}"] > div > :nth-child(3)`) }
    getProductCardBtnByIndex(index) { return $(`[data-testid="home-product-card-section-card-grid-item-${index}"] a`) }
    getProductCardBtnTextByIndex(index) { return $(`//div[@data-testid="home-product-card-section-card-grid-item-${index}"]//a//button//span | //div[@data-testid="home-product-card-section-card-grid-item-${index}"]//a//p`) }
    //Method
    async validateCards() {
        await this.scrollThroughPageToGetElementsLoaded()
        let productCardsContent = await this.getProductCardsContent()

        await browser.addStep(
            'Validating product cards length is equal to ' + productCardsContent.length,
            productCardsContent.length === await this.productCards.length
        )

        for (let index = 0; index < (await this.productCards).length; index++) {
            await (await this.getProductCardEyebrowByIndex(index)).validateText((productCardsContent[index].eyebrow).toUpperCase())
            await (await this.getProductCardTitleByIndex(index)).validateText(productCardsContent[index].cardTitle)
            await (await this.getProductCardBtnTextByIndex(index)).validateText(productCardsContent[index].buttonContent.text)
        }
    }

    async validateTitleAndText() {
        await this.title.waitForDisplayed()
        await this.title.scrollIntoView()
        await (await this.eyebrow).validateText(this.eyebrowContent.toUpperCase())
        await (await this.title).validateText(this.titleContent)
    }

    async validateContent() {
        await this.title.waitForDisplayed()

        await this.validateTitleAndText()
        await this.validateCards()
    }

    async validateCTA() {
        await this.scrollThroughPageToGetElementsLoaded()
        let productCardsContent = await this.getProductCardsContent()
        await browser.addStep('Validating product cards length', productCardsContent.length === (await this.productCards).length)

        for (let index = 0; index < (await this.productCards).length; index++) {
            await this.getProductCardBtnByIndex(index).validateHref(productCardsContent[index].buttonContent.href)
            await this.validateCtaButtonAndGoBack(await this.getProductCardBtnByIndex(index), productCardsContent[index].buttonContent.href)
        }
    }
}

module.exports = SharedProductCards