/**
 * @author drodriguez
 * @date 10-30-2025
*/

const contentful = require('../../../../../utils/contentful.js')
const FDRLearnMoreCarouselComponent = require('../components/fdr_learn_more_carousel_component.js')

class ContactPageLearnMoreSection extends FDRLearnMoreCarouselComponent {

    // Content
    async getTitleText() { return await contentful.getEntryText('6QhZAuxvbgN0mLOBp7lW6J') }
    async getCarouselContent() { return await contentful.getEntryText('2Kz3EBy66x7yH6nHfuJ0x6') }

}

module.exports = ContactPageLearnMoreSection