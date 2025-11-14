/**
* @author mhuang
* @date 12-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedArticlesCarousel = require('../../shared_components/shared_articles_carousel')

class HomeEquityLoanArticlesCarousel extends SharedArticlesCarousel {
    // contentful db
    async getArticlesCarouselTitle() { return await contentful.getEntryText('6bKAkEzxIflVBiAP7ekm8x') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('7vsQYl7H33Q9WvemdqBvNr') }
}

module.exports = HomeEquityLoanArticlesCarousel