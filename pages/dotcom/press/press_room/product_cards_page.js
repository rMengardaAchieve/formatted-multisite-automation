/**
* @author drodriguezFDR
* @date 07-19-2022
*/

const SharedProductCards = require('../../shared_components/shared_product_cards_page.js')

class ProductCards extends SharedProductCards {
    //Labels and text
    get titleContent() { return 'Achieve Assets' }

    getProductCardsContent() {
        return [
            {
                cardTitle: 'Media kit',
                cardText: 'Discover all of our brand assets in one convenient place.',
                buttonContent: {
                    href: '/about-achieve/press/press-kit',
                    text: 'Go to kit',
                }
            },
            {
                cardTitle: 'Fact sheet',
                cardText: 'View our latest stats and learn about who we stand for and what we do.',
                buttonContent: {
                    href: '',
                    text: 'Download',
                }
            },
            {
                cardTitle: 'Questions?',
                cardText: 'Not finding what you need? We’re here to help! Reach out to our PR team.',
                buttonContent: {
                    href: 'mailto:press@achieve.com',
                    text: 'Contact Us',
                }
            }
        ]
    }

    // Unique Selectors
    getProductCardTitleByIndex(index) { return $(`[data-testid="home-product-card-section-card-grid-item-${index}"] > div > :nth-child(2)`) }
    getProductCardTextByIndex(index) { return $(`[data-testid="home-product-card-section-card-grid-item-${index}"] > div > :nth-child(3)`) }
    //Unique Section Methods
    async validateTitleAndText() {
        await this.title.waitForDisplayed()
        await (await this.title).validateText(this.titleContent)
    }

    async validateCards() {
        const productCardsContent = this.getProductCardsContent()
        await browser.addStep(
            'Validating product cards length is equal to ' + productCardsContent.length,
            productCardsContent.length === (await this.productCards).length
        )

        for (let index = 0; index < (await this.productCards).length; index++) {
            await (await this.getProductCardTitleByIndex(index)).validateText(productCardsContent[index].cardTitle)
            await (await this.getProductCardTextByIndex(index)).validateText(productCardsContent[index].cardText)
            await (await this.getProductCardBtnTextByIndex(index)).validateText(productCardsContent[index].buttonContent.text)
        }
    }

}

module.exports = ProductCards
