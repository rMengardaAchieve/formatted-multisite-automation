/**
* @author mhuang
* @date 02-09-2023
*/

const contentful = require('../../../utils/contentful')
const SharedFaq = require('../shared_components/shared_faq_page')

class MoloFaq extends SharedFaq {

    //Unique Section Methods
    async getFaqTitleContent() { return await contentful.getEntryText('6I6S0oIiccqH0tvvuabgIm') }
    async getfaqContent() {
        return await contentful.getFAQs('4GdSsXAQ7EI9GxlWi4mXoa')
    }
}

module.exports = MoloFaq