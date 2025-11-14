/**
 * @author mhuang
 * @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page.js')

class ARWhoTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('7k6DMjCL21kV6Y31tumTxr') }

}

module.exports = ARWhoTrustMarkers