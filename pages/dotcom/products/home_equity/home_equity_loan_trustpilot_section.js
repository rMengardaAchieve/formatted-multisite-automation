/**
* @author mhuang
* @date 12-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedTrustpilot = require('../../shared_components/shared_trustpilot_page')

class HomeEquityLoanTrustPilot extends SharedTrustpilot {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('iiXxbN9BlXqiblyQVfZlD') }
    async getEyebrowContent() { return await contentful.getEntryText('4RtpqSQuj1TkWcdX0o2XbJ') }
}

module.exports = HomeEquityLoanTrustPilot