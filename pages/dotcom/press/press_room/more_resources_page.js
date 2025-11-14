/**
* @author drodriguezFDR
* @date 08-01-2022
*/

const SharedMoreResourcesCarousel = require('../shared_components/shared_more_resources_carousel_page.js')

class HPMoreResources extends SharedMoreResourcesCarousel {

    get carouselContent() {
        return [
            {
                bugline: 'Dedicated to being here for you',
                title: 'Everyone deserves a better financial future.',
                text: 'That’s what we’ve been committed to since 2002.'
            },
            {
                bugline: 'A coast-to-coast team',
                title: 'A company with heart',
                text: 'We’re financial experts passionate about helping people.'
            },
            {
                bugline: 'A vision of a brighter tomorrow',
                title: 'Built from the ground up',
                text: 'Our founders started this company to serve hardworking everyday people.'
            }
        ]
    }

}

module.exports = HPMoreResources
