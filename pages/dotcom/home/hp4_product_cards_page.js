/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const contentful = require('../../../utils/contentful.js')
const SharedProductCards = require('../shared_components/shared_product_cards_page.js')

class HPProductCards extends SharedProductCards {

    //Labels and text
    get titleContent() { return 'Solutions built around you' }
    get subtitleContent() { return 'Nothing we do for our members is one-size-fits-all.' }
    get subtitleLinkContent() { return { text: 'Find your solution', href: '/get-started?section=achieve_web' } }

    async getProductCardsContent() { return contentful.getEntryText('3no5FELRv0sBqV2CVoH0i5') }

    //Unique Section Methods

}

module.exports = HPProductCards
