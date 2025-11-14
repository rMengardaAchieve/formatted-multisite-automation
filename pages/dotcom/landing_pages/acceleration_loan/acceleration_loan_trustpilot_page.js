/**
* @author rmengarda
* @date 06-05-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustpilot = require('../../shared_components/shared_trustpilot_page.js')

class AccelerationLoanTrustpilot extends SharedTrustpilot {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('6pR8qbQiz99KJ4zrB0ZZu0') }
}

module.exports = AccelerationLoanTrustpilot