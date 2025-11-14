/**
 * @author drodriguez
 * @date 10-30-2025
*/

const contentful = require('../../../../../utils/contentful.js')
const EmailForm = require('./components/fdr_email_component.js')

class ContactPageEmailFormSection extends EmailForm {

    // Content
    async getEmailFormContent() { return await contentful.getEntryText('5iKEAznec2xrc8tUMtauZJ') }
    async getEmailSuccess() { return await contentful.getEntryText('13xlfBYUDdxEIsCRKGQs2q') }

}

module.exports = ContactPageEmailFormSection