/**
* @author drodriguezFDR
* @date 07-19-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductCards = require('../../shared_components/shared_product_cards_page.js')

class ProductCards extends SharedProductCards {
    //Labels and text
    get eyebrowContent() { return 'Explore your options' }
    get titleContent() { return 'Pay debt fast with other debt solutions' }

    async getProductCardsContent() { return await contentful.getEntryText('Jmu9libIdqKJvGMrfnkwf') }

    //Unique Section Methods

}

module.exports = ProductCards
