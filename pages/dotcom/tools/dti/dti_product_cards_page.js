/**
 * @author mhuang
 * @date 08/09/23
*/

const contentful = require('../../../../utils/contentful')
const SharedBlogProductCards = require('../../shared_components/shared_blog_product_cards_page')

class DTIProductCards extends SharedBlogProductCards {
    get title() { return $('[data-testid="DTIProductCards_section"] h2') }
    get subtitle() { return $('[data-testid="DTIProductCards_subtitle"]') }

    async getProductCardsTitleContent() { return await contentful.getEntryText('4eutG1CqGlHBPPsVEttPdK') }
    async getProductCardsSubTitleContent() { return await contentful.getEntryText('6E3fI4H1iLAysRehMOcNFc') }
    async getProductCardContent() { return await contentful.getEntryText('3mXnBbWbKBj2Jbv3M2ZMI8') }

    async isSectionDisplayed() {
        await this.title.waitForDisplayed()
        await this.subtitle.waitForDisplayed()
    }

    async validateContent() {
        await this.title.validateText(await this.getProductCardsTitleContent())
        await this.subtitle.validateText(await this.getProductCardsSubTitleContent())

        let productCardContentArr = await this.getProductCardContent()
        productCardContentArr[0] = productCardContentArr.splice(1, 1, productCardContentArr[0])[0]
        this.getProductCardContent = () => { return productCardContentArr }
        await super.validateContent()
    }
}

module.exports = DTIProductCards