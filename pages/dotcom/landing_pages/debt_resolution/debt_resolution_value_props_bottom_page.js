/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageValueProps = require('../../shared_components/shared_landing_page_value_props_page.js')

class DebtResolutionValuePropsBottom extends LandingPageValueProps {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('MSR9V8w4YWKCHbdjuBHUT') }
    async getSectionContent() { return await contentful.getEntryText('6m6lgnlXDg3lp3EiD7wYTE') }
}

module.exports = DebtResolutionValuePropsBottom