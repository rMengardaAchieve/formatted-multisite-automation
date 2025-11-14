/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductCards = require('../../shared_components/shared_product_cards_page.js')

class HomeEquityLoanPerkspotProductCards extends SharedProductCards {
    get eyebrowContent() { return 'Explore your options' }
    get titleContent() { return 'Find the right debt solution for you' }

    async getProductCardsContent() { return await contentful.getEntryText('6zTa5sbps8nydjLy48YqCs') }
}

module.exports = HomeEquityLoanPerkspotProductCards