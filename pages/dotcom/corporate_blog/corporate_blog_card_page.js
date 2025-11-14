/**
* @author mhuang
* @date 01-06-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedBlogProductCards = require('../shared_components/shared_blog_product_cards_page.js')

class CorporateBlogProductCards extends SharedBlogProductCards {    
    async getProductCardContent() { return contentful.getEntryText('6sXNpaVjWjQFxlEdP9seNi') }
}

module.exports = CorporateBlogProductCards