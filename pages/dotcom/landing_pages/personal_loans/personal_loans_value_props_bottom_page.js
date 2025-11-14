/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class PersonalLoansValuePropsBottom extends SharedPersonalizedExperience {
    // Returns the 1-indexed position of the second Value Prop component (used to disambiguate duplicate locators)
    getDefaultSectionIndex() { return 2 }
    async getTitleContent1() { return await contentful.getEntryText('4miaTySjvljtd1lMrp9y15') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_pl' }
    async getSectionContent() { return await contentful.getEntryText('OiLRU1rmxAuWrBngis0Dm') }
    async getValuePropsButtonContent() { return contentful.getEntryText('5R2ToKfo2gayn6nHqyWwls') }
}

module.exports = PersonalLoansValuePropsBottom