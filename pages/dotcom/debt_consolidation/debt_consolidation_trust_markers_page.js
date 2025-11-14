/**
* @author mhuang
* @date 06-09-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedTrustMarkers = require('../shared_components/shared_trustmarkers_page.js')

class DebtConsolidationTrustMarkers extends SharedTrustMarkers {
    // contentful db
    async getTrustMarkersContent() { return await contentful.getEntryText('6BZAeyldD3wHry3kx62Zxq') }
}

module.exports = DebtConsolidationTrustMarkers