/**
* @author mhuang
* @date 10-05-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedTestimonialsCarouselV2 = require('../../shared_components/shared_testimonials_carouselV2.js')

class ARHowTestimonialsCarouselV2 extends SharedTestimonialsCarouselV2 {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('3f4y2VP3bS6UtSSrAseLdH') }
    async getTestimonialContent() { return await contentful.getEntryText('70jemOYdPv6MmA4ehppYFf') }
}

module.exports = ARHowTestimonialsCarouselV2