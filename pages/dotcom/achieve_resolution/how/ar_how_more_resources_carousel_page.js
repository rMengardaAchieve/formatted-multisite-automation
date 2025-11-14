/**
 * @author mhuang
 * @date 10-09-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedMoreResourcesCarousel = require('../../shared_components/shared_more_resources_carousel_page.js')

class ARHowMoreResourcesCarousel extends SharedMoreResourcesCarousel {
    async getTitleContent() { return await contentful.getEntryText('36g9mZLPC7DJUgB88gVnH4') }
    async getCarouselContent() { return await contentful.getEntryText('3KOWm2VAx8qE8HOJXdPToJ') }
}

module.exports = ARHowMoreResourcesCarousel