/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageValueProps = require('../../shared_components/shared_landing_page_value_props_page.js')

class DebtResolutionValuePropsTop extends LandingPageValueProps {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('d1727368445870-6qhMlY4tCBSt749W7uLOBu') }
    async getSectionContent() { return await contentful.getEntryText('d1727368445870-2Xwf2Z3nc3ALJgWonGKSUx') }
}

module.exports = DebtResolutionValuePropsTop