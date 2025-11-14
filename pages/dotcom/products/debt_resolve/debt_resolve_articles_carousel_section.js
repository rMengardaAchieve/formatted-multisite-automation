/**
* @author mhuang
* @date 09-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedArticlesCarousel = require('../../shared_components/shared_articles_carousel')

class ResolveDebtArticlesCarousel extends SharedArticlesCarousel {
    // contentful db
    async getArticlesCarouselTitle() { return await contentful.getEntryText('7AbOmPqNjoQkgTft32tFBC') }
    async getArticlesCarouselPageSection() { return await contentful.getEntryText('6CXwy35mpMEDzjSK1wk4wM') }
    async viewAllArticlesLink() { return await contentful.getEntryText('6AaUXBkodkef54yXUO3L8B') }
}

module.exports = ResolveDebtArticlesCarousel