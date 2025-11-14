/**
 * @author mhuang
 * @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page.js')

class ARHowTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('6jaaoAZKH15bGEKXff2y3l') }

}

module.exports = ARHowTrustMarkers