/**
* @author mhuang
* @date 12-20-2022
*/

const SharedFaq = require('../../../shared_components/shared_faq_page.js')
const contentful = require('../../../../../utils/contentful.js')

class Faq extends SharedFaq {
    async getfaqContent() {
        return await contentful.getFAQs('1SVmk0hHTNMk5mkX3xN3Q1')
    }
}

module.exports = Faq
