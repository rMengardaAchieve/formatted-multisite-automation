/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful')
const SharedFaq = require('../shared_components/shared_faq_page')

class AccelerationLoanFaq extends SharedFaq {
    async getFaqTitleContent() { return await contentful.getEntryText('6fien8Jqf1PbR14Z4sOA2g') }
    async getfaqContent() { return await contentful.getFAQs('6Ip9srebt40Or7ybaYVFJY') }
}

module.exports = AccelerationLoanFaq