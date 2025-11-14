/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page.js')

class DebtConsolidationMPNBTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('3ASRcQtmejyWlVAQoMC2da') }
}

module.exports = DebtConsolidationMPNBTrustMarkers