/**
* @author mhuang
* @date 2-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedBlogProductCards = require('../shared_components/shared_blog_product_cards_page.js')

class PartnersProductCards extends SharedBlogProductCards {    
    async getProductCardContent() { return await contentful.getEntryText('5oyb301fXY5FKQL4wE4Cxt') }
    async getProductCardText(productCardSelector) { return $$(`${productCardSelector} > div > p`) }
    
    async validateContent() {
        await this.productCardContainerTitle.scrollIntoView({block:'center'})
        let productCardContent = await this.getProductCardContent()
        
        for (let i = 0; i < await this.productCards.length; i++) {
            let productCard = (await this.getProductCardByIndex(i)).selector
            await (await this.getProductCardTitle(productCard)).validateText(productCardContent[i].cardTitle)
            await (await this.getProductCardText(productCard))[0].validateText(productCardContent[i].cardSubtitle)
            await (await this.getProductCardText(productCard))[1].validateText(productCardContent[i].cardText)
            await (await this.getProductCardButtonText(productCard)).validateText(productCardContent[i].buttonContent.text)
        }
    }
}

module.exports = PartnersProductCards