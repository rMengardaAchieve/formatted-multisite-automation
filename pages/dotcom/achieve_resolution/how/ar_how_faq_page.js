/**
* @author mhuang
* @date 10-06-23
*/

const contentful = require('../../../../utils/contentful')
const SharedFaq = require('../../shared_components/shared_faq_page')

class ARHowFaq extends SharedFaq {

    //Unique Section Methods
    async getFaqTitleContent() { return await contentful.getEntryText('2Cmfnw6w6QYYGjZIAPAgLi') }
    async getfaqContent() {
        return await contentful.getFAQs('p3xWWA1IoaJgAg7K9ugM3')
    }
}

module.exports = ARHowFaq