/**
* @author rmengarda
* @date 05-22-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTrustpilot = require('../../shared_components/shared_trustpilot_page.js')

class HomeEquityLoanPerkspotTrustpilot extends SharedTrustpilot {
    async getEyebrowContent() { return await contentful.getEntryText('4RtpqSQuj1TkWcdX0o2XbJ') }
    async getTitleContent() { return await contentful.getEntryText('iiXxbN9BlXqiblyQVfZlD') }
}

module.exports = HomeEquityLoanPerkspotTrustpilot