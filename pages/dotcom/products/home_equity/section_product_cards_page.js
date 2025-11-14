/**
* @author drodriguezFDR
* @date 07-19-2022
*/

const SharedProductCards = require('../../shared_components/shared_product_cards_page.js')
const contentful = require('../../../../utils/contentful.js')

class ProductCards extends SharedProductCards {
    //Labels and text
    get eyebrowContent() { return 'Explore your options' }
    get titleContent() { return 'Find the right debt solution for you' }

    async getProductCardsContent() { return await contentful.getEntryText('mS6FzrCZ8YAyARk6EnU4y') }

    //Unique Section Methods

}

module.exports = ProductCards
