/**
* @author mhuang
* @date 09-16-2024
*/

const SharedTestimonialsCarouselV2 = require('../../shared_components/shared_testimonials_carouselV2')
const contentful = require('../../../../utils/contentful')

class ResolveDebtTestimonialsCarousel extends SharedTestimonialsCarouselV2 {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('735g7JYoqDrugxPdovcjUt') }
    async getEyebrowContent() { return await contentful.getEntryText('7cWAdowe8c9jOosUlYAObx') }
    async getTestimonialContent() { return await contentful.getEntryText('2MG1BMn6hDTfM3LeTeyDEj') }
}

module.exports = ResolveDebtTestimonialsCarousel