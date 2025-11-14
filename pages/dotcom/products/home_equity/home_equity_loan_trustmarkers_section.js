/**
 * @author mhuang
 * @date 12-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page')

class HomeEquityLoanTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('QlwRT7jgNhZVTSNyf1Ls1') }

}

module.exports = HomeEquityLoanTrustMarkers