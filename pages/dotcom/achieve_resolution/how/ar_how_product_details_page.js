/**
* @author mhuang
* @date 06-09-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductDetails = require('../../shared_components/shared_product_details_page.js')

class ARHowProductDetails extends SharedProductDetails {    
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('7yCpmtIAlm24GJHOYDC3Z2') }
    async getEyebrowContent() { return await contentful.getEntryText('2BQ3H999lyEPOUpeR8qDvI') }
    async getGridContent() { return await contentful.getEntryText('73oBenKGNon5d6Adj9qUzN') }
}

module.exports = ARHowProductDetails