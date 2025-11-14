/**
* @author mhuang
* @date 12-16-2024
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductDetails = require('../../shared_components/shared_product_details_page.js')

class HomeEquityLoanProductDetails extends SharedProductDetails {
    get defaultStickyTabsIndex() { return 1 }
    async getTitleContent() { return await contentful.getEntryText('23ksJj3p2L76JQZRjPKQ2X') }
    async getEyebrowContent() { return await contentful.getEntryText('32Wsd98JpaxBvjMtW2H7Ub') }
    async getGridContent() { return await contentful.getEntryText('6Fbn9wbSlnU4XJOkllzlSK') }
}

module.exports = HomeEquityLoanProductDetails