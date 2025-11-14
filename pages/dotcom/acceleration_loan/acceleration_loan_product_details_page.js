/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedProductDetails = require('../shared_components/shared_product_details_page.js')

class AccelerationLoanProductDetails extends SharedProductDetails {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('1Cdi3fbSWh4fNEVhryspUc') }
    async getTitleContent() { return await contentful.getEntryText('5xNih9nhwnn9nEj4tSzc6Q') }
    async getGridContent() { return await contentful.getEntryText('BJK8SAxEYlkYeRr4ziqwP') }

    get defaultAlternatingCtaFlag() { return true }
}

module.exports = AccelerationLoanProductDetails