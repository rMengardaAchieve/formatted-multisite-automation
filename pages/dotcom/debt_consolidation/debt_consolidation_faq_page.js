/**
* @author mhuang
* @date 10-05-23
*/

const SharedFaq = require('../shared_components/shared_faq_page')
const contentful = require('../../../utils/contentful')

class DebtConsolidationFaq extends SharedFaq {

    //Unique Section Methods
    async getFaqTitleContent() { return await contentful.getEntryText('1kFT3Crkt699VbNTye76Lh') }
    async getfaqContent() {
        return await contentful.getFAQs('7iAw15oa7YRhVH8gXarr27')
    }
}

module.exports = DebtConsolidationFaq