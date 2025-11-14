/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class ValuePropsSection2 extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 2 }

    async getTitleContent1() { return await contentful.getEntryText('d1727368699584-3Gc6JuUVbBT22BrazfUYLt') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_hl' }
    async getSectionContent() { return await contentful.getEntryText('d1727368699584-6ZDsuk4clQ3rVuUJsAssRQ') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('d1727368699584-7IlvuaJl0W4v4yvRPXr7HY') }

    //Unique Section Methods
}

module.exports = ValuePropsSection2