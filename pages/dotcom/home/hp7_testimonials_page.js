/**
* @author drodriguezFDR
* @date 08-01-2022
*/

const SharedTestimonialsCarousel = require('../shared_components/shared_testimonials_carousel_page.js')

class HPTestimonials extends SharedTestimonialsCarousel {

    get carouselContent() {
        return [
            {
                title: 'I found compassion, understanding to my situation, and I found a plan. … It de-stressed my life.',
                sign: 'Annette G., member since 2016'
            },
            {
                title: 'We were able to completely pay off what we owed in health bills. I mean that was just such a huge relief right there. We’re back on track for 2022.',
                sign: 'Tamara C., member since 2021'
            },
            {
                title: 'Our loan enabled us to consolidate debt into a lower interest, single payment to help bring our debt under control…It made me feel like I wasn’t ' +
                    'alone and that other people were dealing with similar things.',
                sign: 'Leah M., member since 2020'
            }
        ]
    }
}

module.exports = HPTestimonials
