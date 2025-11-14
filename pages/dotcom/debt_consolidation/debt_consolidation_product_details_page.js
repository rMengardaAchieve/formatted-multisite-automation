/**
* @author mhuang
* @date 06-09-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedProductDetails = require('../shared_components/shared_product_details_page.js')

class DebtConsolidationProductDetails extends SharedProductDetails {    
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('1aCJhyDpkVrqzrmiGBgukN') }
    async getGridContent() { return await contentful.getEntryText('52n5KpgyhiFzGfR6gD6xa9') }
}

module.exports = DebtConsolidationProductDetails