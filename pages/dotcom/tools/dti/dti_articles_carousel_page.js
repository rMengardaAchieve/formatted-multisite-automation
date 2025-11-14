/**
 * @author mhuang
 * @date 08/09/23
*/

const contentful = require('../../../../utils/contentful')
const SharedArticlesCarousel = require('../../shared_components/shared_articles_carousel')

class DTIArticlesCarousel extends SharedArticlesCarousel {
    async getArticlesCarouselTitle() { return await contentful.getEntryText('1hex2u10eR02VsntL5aD8s') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('6lKhpzhQZiRj8WSXjArVS5') }
}

module.exports = DTIArticlesCarousel