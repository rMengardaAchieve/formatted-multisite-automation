/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedFaqPage = require('../../shared_components/shared_faq_page.js')

class ResolveDebtFaq extends SharedFaqPage {
    async getFaqTitleContent() { return await contentful.getEntryText('3WrbV1Pz1fwnDamijqX3R1') }
    async getfaqContent() {
        return await contentful.getFAQs('4s5uKq6sXum7LPyDchizqB')
    }
    get getStartedBtnHrefContent() { return '/get-started?brand=achieve&section=achieve_dr' }
}

module.exports = ResolveDebtFaq