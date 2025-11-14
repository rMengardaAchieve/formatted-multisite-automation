/**
* @author mhuang
* @date 1-06-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedBlogProductCards = require('../shared_components/shared_blog_product_cards_page.js')

class ConsumerBlogProductCards extends SharedBlogProductCards {    
    async getProductCardContent() { return contentful.getEntryText('6PYhuSYxKra6wPuy79MhI5') }
}

module.exports = ConsumerBlogProductCards