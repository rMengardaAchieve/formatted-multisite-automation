/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class HomeEquityLoanPerkspotValuePropsBottom extends SharedPersonalizedExperience {
    // Returns the 1-indexed position of the second Value Prop component (used to disambiguate duplicate locators)
    getDefaultSectionIndex() { return 2 }
    async getTitleContent1() { return await contentful.getEntryText('6qhMlY4tCBSt749W7uLOBu') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_hl' }
    async getSectionContent() { return await contentful.getEntryText('2Xwf2Z3nc3ALJgWonGKSUx') }
    async getValuePropsButtonContent() { return contentful.getEntryText('7mBPAdq6SYyk16gbz6H7xD') }
}

module.exports = HomeEquityLoanPerkspotValuePropsBottom