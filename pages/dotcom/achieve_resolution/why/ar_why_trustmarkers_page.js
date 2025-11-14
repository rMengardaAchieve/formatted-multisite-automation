/**
 * @author mhuang
 * @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page.js')

class ARHWhyTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('sCsBamXxWvvZfbwSRYoeh') }

}

module.exports = ARHWhyTrustMarkers

