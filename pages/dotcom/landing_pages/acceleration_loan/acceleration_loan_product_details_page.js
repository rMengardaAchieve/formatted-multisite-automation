/**
* @author rmengarda
* @date 06-05-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductDetails = require('../../shared_components/shared_product_details_page.js')

class AccelerationLoanProductDetails extends SharedProductDetails {
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('1Cdi3fbSWh4fNEVhryspUc') }
    async getTitleContent() { return await contentful.getEntryText('5xNih9nhwnn9nEj4tSzc6Q') }
    async getGridContent() { return await contentful.getEntryText('7C2P2qwVCSbEMKumZjTi5y') }

    get defaultAlternatingCtaFlag() { return true }
}

module.exports = AccelerationLoanProductDetails