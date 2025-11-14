/**
* @author mhuang
* @date 10-05-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTestimonialsCarouselV2 = require('../../shared_components/shared_testimonials_carouselV2.js')

class ARWhoTestimonialsCarouselV2 extends SharedTestimonialsCarouselV2 {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('CeI5HOf8i71aDaE5NE5jg') }
    async getTestimonialContent() { return await contentful.getEntryText('uehD2jvOn9p5vR9LP4ZZ5') }
}

module.exports = ARWhoTestimonialsCarouselV2