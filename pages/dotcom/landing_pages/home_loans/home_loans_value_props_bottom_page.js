/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class HomeLoansValuePropsBottom extends SharedPersonalizedExperience {
    // Returns the 1-indexed position of the second Value Prop component (used to disambiguate duplicate locators)
    getDefaultSectionIndex() { return 2 }
    async getTitleContent1() { return await contentful.getEntryText('65EcmEg0P2vR0K2BjfDWxO') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_hl' }
    async getSectionContent() { return await contentful.getEntryText('6RxwvrSz5zBmFETErAdhh8') }
    async getValuePropsButtonContent() { return contentful.getEntryText('9BtSKkCTaBsLJrQhsoomm') }
}

module.exports = HomeLoansValuePropsBottom