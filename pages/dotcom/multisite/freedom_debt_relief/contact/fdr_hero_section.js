/**
 * @author drodriguez
 * @date 10-30-2025
*/

const contentful = require('../../../../../utils/contentful.js')
const FdrContactHeroComponent = require('./components/fdr_contact_hero_component.js')

class ContactPageHeroSection extends FdrContactHeroComponent {

    // Content
    async getHeaderText() { return await contentful.getEntryText('3ID5klDlRsHYuIAFVivoar') }
    async getContentText() { return await contentful.getEntryText('hMX5sWheOAJc9LLT7iNIH') }
    async getPrimaryButton() { return await contentful.getEntryText('5n0UY8wiHGYKFQjtICoLbb') }
    async getSecondaryButton() { return await contentful.getEntryText('44r6B4EA9vYdOW30Iathat') }

}

module.exports = ContactPageHeroSection