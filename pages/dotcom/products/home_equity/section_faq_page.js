/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedFaqPage = require('../../shared_components/shared_faq_page.js')

class FaqPage extends SharedFaqPage {

    //Unique Section Methods
    async getFaqTitleContent() { return await contentful.getEntryText('bH1c68DtEGTEH7vIuqZ43') }
    get getStartedBtnHrefContent() { return '/get-started?brand=achieve&section=achieve_hl' }
    get getSeeMoreFaqsLink() { return $('a:has([data-testid="faqs-link-faq"])') }
    get seeMoreFaqsLinkHref() { return '/frequently-asked-questions' }

    async validateCTA() {
        await (await this.title).waitForDisplayed()
        await this.getSeeMoreFaqsLink.scrollIntoView({ block: 'center' })
        await this.validateCtaButtonAndGoBack(this.getSeeMoreFaqsLink, this.seeMoreFaqsLinkHref)
    }

    async getfaqContent() {
        return await contentful.getFAQs('6Yc3oOunO34WLThMiAdhca')
    }
}

module.exports = FaqPage