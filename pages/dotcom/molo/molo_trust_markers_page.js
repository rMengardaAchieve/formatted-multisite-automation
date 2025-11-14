/**
* @author mhuang
* @date 02-16-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedTrustMarkers = require('../shared_components/shared_trustmarkers_page.js')

class MoloTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('5NSTbumpfsMkz7PUooHkdj') }
}

module.exports = MoloTrustMarkers