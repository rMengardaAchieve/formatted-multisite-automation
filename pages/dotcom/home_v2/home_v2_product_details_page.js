/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedProductDetails = require('../shared_components/shared_product_details_page.js')

class HomeV2ProductDetails extends SharedProductDetails {    
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('4tML2B58eJGnbikVyaAnxZ') }
    async getGridContent() { return await contentful.getEntryText('3eVLhh2QWOScwoD4j4Lbe2') }
}

module.exports = HomeV2ProductDetails