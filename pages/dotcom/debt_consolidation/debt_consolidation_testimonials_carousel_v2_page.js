/**
* @author mhuang
* @date 10-05-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedTestimonialsCarouselV2 = require('../shared_components/shared_testimonials_carouselV2.js')

class DebtConslidationTestimonialsCarouselV2 extends SharedTestimonialsCarouselV2 {    
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('4DySSt2QjMAo5S8k2Qbcti') }
    async getTitleContent() { return await contentful.getEntryText('tR76BePv7ZsOapQmg0jzr') }
    async getTestimonialContent() { return await contentful.getEntryText('6rHiCyMiJpsN0JcJJzJHWw') }
}

module.exports = DebtConslidationTestimonialsCarouselV2