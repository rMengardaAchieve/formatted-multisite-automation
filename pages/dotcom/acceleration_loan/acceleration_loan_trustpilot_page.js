/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedTrustpilot = require('../shared_components/shared_trustpilot_page.js')

class AccelerationLoanTrustpilot extends SharedTrustpilot {    
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('6pR8qbQiz99KJ4zrB0ZZu0') }
}

module.exports = AccelerationLoanTrustpilot