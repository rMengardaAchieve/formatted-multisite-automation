/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustMarkers = require('../../shared_components/shared_trustmarkers_page.js')

class HomeEquityLoanMoneyTrustMarkers extends SharedTrustMarkers {
    async getTrustMarkersContent() { return await contentful.getEntryText('5JnqrpMMK5KMOGLoDlNIsZ') }
}

module.exports = HomeEquityLoanMoneyTrustMarkers