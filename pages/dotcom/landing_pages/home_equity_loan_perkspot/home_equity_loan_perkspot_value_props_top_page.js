/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class HomeEquityLoanPerkspotValuePropsTop extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 1 }
    async getTitleContent1() { return await contentful.getEntryText('3Gc6JuUVbBT22BrazfUYLt') }
    async getSectionContent() { return await contentful.getEntryText('6ZDsuk4clQ3rVuUJsAssRQ') }
    async getValuePropsButtonContent() { return contentful.getEntryText('7IlvuaJl0W4v4yvRPXr7HY') }
}

module.exports = HomeEquityLoanPerkspotValuePropsTop