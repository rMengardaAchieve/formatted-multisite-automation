/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustpilot = require('../../shared_components/shared_trustpilot_page.js')

class DebtConsolidationMPNBTrustpilotCarousel extends SharedTrustpilot {
    async getTitleContent() { return await contentful.getEntryText('1OXpzKCJNZadLlH3jEf3j8') }
}

module.exports = DebtConsolidationMPNBTrustpilotCarousel