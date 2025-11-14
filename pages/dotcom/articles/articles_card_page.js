/**
* @author mhuang
* @date 1-03-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedBlogProductCards = require('../shared_components/shared_blog_product_cards_page.js')

class ArticleProductCards extends SharedBlogProductCards {    
    async getProductCardContent() { return await contentful.getEntryText('3HzHXGCP5ZbuA0f9cba4sU') }
}

module.exports = ArticleProductCards