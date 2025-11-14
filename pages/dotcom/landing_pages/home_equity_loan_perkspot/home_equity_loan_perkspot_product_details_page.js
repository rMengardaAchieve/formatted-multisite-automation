/**
* @author rmengarda
* @date 05-22-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductDetails = require('../../shared_components/shared_product_details_page.js')

class HomeEquityLoanPerkspotProductDetails extends SharedProductDetails {
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('32Wsd98JpaxBvjMtW2H7Ub') }
    async getTitleContent() { return await contentful.getEntryText('23ksJj3p2L76JQZRjPKQ2X') }
    async getGridContent() { return await contentful.getEntryText('5KnCFCs8mlDp5V46qgM1lp') }

    get defaultAlternatingCtaFlag() { return true }
}

module.exports = HomeEquityLoanPerkspotProductDetails