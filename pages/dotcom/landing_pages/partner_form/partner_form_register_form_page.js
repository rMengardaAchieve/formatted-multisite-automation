/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageRegisterForm = require('../../shared_components/shared_landing_page_register_form_page.js')

class PartnerFormRegisterForm extends LandingPageRegisterForm {
    // contentful db
    async getRegisterFormSFIntro() { return await contentful.getEntryText('4aTsIcPkiaoOTWzV9qguA5') }
    async getRegisterFormCopy() { return await contentful.getEntryText('7aS1eiUTq7mBPFdS0H1Ghl') }
    async getRegisterFormResponse() { return await contentful.getEntryText('73Hq1JJ8kh2vhcEHrN9VY5') }
    async getRegisterFormCtaButtonResponse() { return await contentful.getEntryText('525I5lnFQ4jyOlYbJHeSCH') }
}

module.exports = PartnerFormRegisterForm