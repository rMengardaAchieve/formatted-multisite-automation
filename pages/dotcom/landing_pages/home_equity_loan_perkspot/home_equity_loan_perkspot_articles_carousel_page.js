/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedArticlesCarousel = require('../../shared_components/shared_articles_carousel.js')

class HomeEquityLoanPerkspotArticlesCarousel extends SharedArticlesCarousel {
    async getArticlesCarouselTitle() { return await contentful.getEntryText('6bKAkEzxIflVBiAP7ekm8x') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('7vsQYl7H33Q9WvemdqBvNr') }
}

module.exports = HomeEquityLoanPerkspotArticlesCarousel