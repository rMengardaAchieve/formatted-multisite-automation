/**
 * @author drodriguez
 * @date 10-30-2025
*/

const contentful = require('../../../../../utils/contentful.js')
const FDRAddressComponent = require('./components/fdr_address_component.js')

class ContactPageAddressSection extends FDRAddressComponent {

    // Content
    async getTitleText() { return await contentful.getEntryText('6V1zP80Xn7I0C6Sdxk4C2D') }
    async getOfficeText() { return await contentful.getEntryText('1bLfhRngHZVj5XRHhsIRg9') }
    async getAddressText() { return await contentful.getEntryText('9N2Pztf0tc6bmAqqdZIJC', { hasMultipleContent: true }) }
}

module.exports = ContactPageAddressSection