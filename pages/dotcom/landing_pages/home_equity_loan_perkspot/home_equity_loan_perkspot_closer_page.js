/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedARCloser = require('../../shared_components/shared_ar_closer.js')

class HomeEquityLoanPerkspotCloser extends SharedARCloser {
    async titleContent() { return await contentful.getEntryText('43sm0X7FODTV52wxJcTZe2') }
    async eyebrowContent() { return await contentful.getEntryText('ZizHjnMyJcJH3bF8By21y') }
    async gridContent() { return await contentful.getEntryText('5ZVsifPKRa9i6ip3T5B6M1') }
    async buttonContent() { return await contentful.getEntryText('lNcd9IN5SeL3CFpdyyz8g') }
}

module.exports = HomeEquityLoanPerkspotCloser