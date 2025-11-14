/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../../utils/contentful')
const SharedProductDetails = require('../../shared_components/shared_product_details_page')

class ARWhyProductDetails extends SharedProductDetails {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('2vFPPjNfKtW8jfPhoUnp3s') }
    async getTitleContent() { return await contentful.getEntryText('2VS9mRRQEZGZk9EdfPoyh1') }
    async getGridContent() { return await contentful.getEntryText('7wfRFUUeMexXmd4qg9tEwK') }
}

module.exports = ARWhyProductDetails