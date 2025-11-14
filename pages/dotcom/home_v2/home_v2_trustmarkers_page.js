/**
 * @author mhuang
 * @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedTrustMarkers = require('../shared_components/shared_trustmarkers_page.js')

class HomeV2TrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('HWebbN8bLOC1m31d0oZ55') }
}

module.exports = HomeV2TrustMarkers