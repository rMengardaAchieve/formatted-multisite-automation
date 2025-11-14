/**
* @author mhuang
* @date 10-05-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedArticlesCarousel = require('../shared_components/shared_articles_carousel.js')

class DebtConsolidationArticlesCarousel extends SharedArticlesCarousel {    
    // contentful db
    async getArticlesCarouselTitle() { return await contentful.getEntryText('4MyrjGmUd2kSVOJm1JCpGU') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('WQyM5p49fVPTSPXLZYVxa') }
    async viewAllArticlesLink() { return await contentful.getEntryText('4YPSxglSFmzpFbbwwdf650') }
}

module.exports = DebtConsolidationArticlesCarousel