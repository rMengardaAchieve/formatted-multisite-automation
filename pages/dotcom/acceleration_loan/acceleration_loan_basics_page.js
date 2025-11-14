/**
* @author mhuang
* @date 11-27-2023
*/

const SharedProductDetails = require('../shared_components/shared_product_details_page.js')

class AccelerationLoanBasics extends SharedProductDetails {    
    get defaultStickyTabsIndex() { return 1 }
}

module.exports = AccelerationLoanBasics