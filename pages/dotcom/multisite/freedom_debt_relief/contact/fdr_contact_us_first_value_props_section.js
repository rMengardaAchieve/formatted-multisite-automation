/**
 * @author drodriguez
 * @date 10-30-2025
*/

const contentful = require('../../../../../utils/contentful.js')
const FDRValuePropsComponent = require('../components/fdr_value_props_component.js')

class ContactPageFirstValuePropsSection extends FDRValuePropsComponent {

    // Content
    async getEyebrowText() { return await contentful.getEntryText('5t92WPf6RFql2iEkYrgXac') }
    async getTitleText() { return await contentful.getEntryText('5KxTTA02jZSnAZKdol2QOk') }
    async getSubtitleText() { return await contentful.getEntryText('62QMf0EwA1NyUc7bOuUuy7') }
    async getGrid() { return await contentful.getEntryText('1PdGEY9tv4mgU5XEIgzhcr') }

}

module.exports = ContactPageFirstValuePropsSection