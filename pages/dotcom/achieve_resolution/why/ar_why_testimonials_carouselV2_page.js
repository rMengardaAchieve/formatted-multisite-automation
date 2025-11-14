/**
* @author mhuang
* @date 10-05-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTestimonialsCarouselV2 = require('../../shared_components/shared_testimonials_carouselV2.js')

class ARWhyTestimonialsCarouselV2 extends SharedTestimonialsCarouselV2 {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('6hzDQ9R24lEsV0pxuBzUre') }
    async getTestimonialContent() { return await contentful.getEntryText('7ndCUw7YD0cRKJt6sYNhoI') }
}

module.exports = ARWhyTestimonialsCarouselV2