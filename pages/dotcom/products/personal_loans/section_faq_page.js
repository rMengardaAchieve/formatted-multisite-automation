/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedFaqPage = require('../../shared_components/shared_faq_page.js')

class FaqPage extends SharedFaqPage {

    //Unique Section Methods
    get titleText() { return 'What you should know' }
    get getStartedBtnHrefContent() { return '/get-started?brand=achieve&section=achieve_pl' }

    async getfaqContent() {
        return await contentful.getFAQs('2PAcmtffMzmSPsnZUxDWKJ')
    }
}

module.exports = FaqPage