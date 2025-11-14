/**
* @author rmengarda
* @date 06-05-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page.js')

class AccelerationLoanTrustmarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('RaK2vbJZgrMwETgJiiG6n') }
}

module.exports = AccelerationLoanTrustmarkers