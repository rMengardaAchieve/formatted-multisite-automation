/**
 * @author mhuang
 * @date 11-27-2023
*/

const contentful = require('../../../../utils/contentful')
const SharedMoreResourcesCarousel = require('../../shared_components/shared_more_resources_carousel_page')

class ARWhyMoreResourcesCarousel extends SharedMoreResourcesCarousel {
    async getTitleContent() { return await contentful.getEntryText('36g9mZLPC7DJUgB88gVnH4') }
    async getCarouselContent() { return await contentful.getEntryText('3Br7hvj9wKAxX4jqi4vXxB') }
}

module.exports = ARWhyMoreResourcesCarousel