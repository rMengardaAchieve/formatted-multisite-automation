/**
* @author mhuang
* @date 10-31-23
*/

const SharedProductDetails = require('../shared_components/shared_product_details_page.js')

class DebtConsolidationBasics extends SharedProductDetails {    
    get defaultStickyTabsIndex() { return 1 }
}

module.exports = DebtConsolidationBasics