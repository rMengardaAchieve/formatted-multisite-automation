/**
* @author mhuang
* @date 03-24-23
*/

const SharedFaq = require('../shared_components/shared_faq_page')
const contentful = require('../../../utils/contentful')

class GoodFaq extends SharedFaq {

    //Unique Section Methods
    async getFaqTitleContent() { return await contentful.getEntryText('2LaM3J52SfPQQu086pNVKb') }
    async getfaqContent() {
        return await contentful.getFAQs('4SJ8Se2DqjFc6LIPn1x0ZH')
    }
}

module.exports = GoodFaq