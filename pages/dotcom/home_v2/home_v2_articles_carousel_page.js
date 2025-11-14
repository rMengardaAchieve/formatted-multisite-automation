/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedArticlesCarousel = require('../shared_components/shared_articles_carousel.js')

class HomeV2ArticlesCarousel extends SharedArticlesCarousel {    
    // contentful db
    async getArticlesCarouselTitle() { return await contentful.getEntryText('3FdZXDYZhjH0IWo2F7RnBg') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('27m652ZCEzQ6Iq1Kfr1GQL') }
}

module.exports = HomeV2ArticlesCarousel