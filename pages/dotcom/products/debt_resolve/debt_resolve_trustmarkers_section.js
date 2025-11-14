/**
 * @author mhuang
 * @date 09-04-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page')

class ResolveDebtTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('4tMOH8rYBPQ0jdRoySIKld') }

}

module.exports = ResolveDebtTrustMarkers