/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageValueProps = require('../../shared_components/shared_landing_page_value_props_page.js')

class DebtResolutionValuePropsTop extends LandingPageValueProps {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('1SVbMXzZfyBk9AgwZq1Hld') }
    async getSectionContent() { return await contentful.getEntryText('F9ZN9LnkoTHssgBeFzmew') }
}

module.exports = DebtResolutionValuePropsTop