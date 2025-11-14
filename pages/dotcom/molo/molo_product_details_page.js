/**
* @author mhuang
* @date 04-08-2024
*/

const contentful = require('../../../utils/contentful.js')
const SharedProductDetails = require('../shared_components/shared_product_details_page.js')

class MoloProductDetails extends SharedProductDetails {    
    // contentful db
    async getGridContent() { return await contentful.getEntryText('2ksKsxuLTa3sDKikhufhHZ') }

    get defaultAlternatingCtaFlag() { return true }

    async validateContent() {
        const content = await this.getGridContent()
        
        for (let i = 0; i < content.length; i++) {
            await (await this.getProductDetailsSectionByIndex(i)).scrollIntoView()
            await (await this.getProductDetailsSectionEyebrowByIndex(i).validateText(content[i].eyebrow))
            await (await this.getProductDetailsSectionTitleByIndex(i).validateText(content[i].cardTitle))
            await (await this.getProductDetailsSectionSubtitleByIndex(i).validateText(content[i].cardSubtitle))
        }
    }
}

module.exports = MoloProductDetails