/**
* @author mhuang
* @date 12-13-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedArticlesCarousel = require('../shared_components/shared_articles_carousel.js')

class AccelerationLoanArticlesCarousel extends SharedArticlesCarousel {    
    // contentful db
    async getArticlesCarouselTitle() { return await contentful.getEntryText('6PLOFHT98N3BWzO1tMeoGn') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('HE1TsmnRspipfysZbD4UT') }
}

module.exports = AccelerationLoanArticlesCarousel