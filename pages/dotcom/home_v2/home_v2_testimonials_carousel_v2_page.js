/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedTestimonialsCarouselV2 = require('../shared_components/shared_testimonials_carouselV2.js')

class HomeV2TestimonialsCarouselV2 extends SharedTestimonialsCarouselV2 {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('4SGvUVqOLIZkakmRgaggqp') }
    async getTitleContent() { return await contentful.getEntryText('1giS4TuhSKC1h74cOr8aiZ') }
    async getTestimonialContent() { return await contentful.getEntryText('2w9RKVWGsmMcgT0EknwdDu') }
}

module.exports = HomeV2TestimonialsCarouselV2