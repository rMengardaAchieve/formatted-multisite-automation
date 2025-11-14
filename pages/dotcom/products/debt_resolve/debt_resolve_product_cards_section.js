/**
* @author mhuang
* @date 09-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedProductCards = require('../../shared_components/shared_product_cards_page')

class ResolveDebtProductCards extends SharedProductCards {
    //Labels and text
    get eyebrowContent() { return 'Explore your options' }
    get titleContent() { return 'Pay debt fast with other debt solutions' }

    async getProductCardsContent() { return await contentful.getEntryText('6vgibhxU9xte4k2zS1BOxw') }

    //Unique Section Methods

}

module.exports = ResolveDebtProductCards
