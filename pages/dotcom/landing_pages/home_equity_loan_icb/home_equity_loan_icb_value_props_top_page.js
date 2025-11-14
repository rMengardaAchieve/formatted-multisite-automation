/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class HomeEquityLoanICBValuePropsTop extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 1 }
    async getTitleContent1() { return await contentful.getEntryText('d1727368445870-6qhMlY4tCBSt749W7uLOBu') }
    async getSectionContent() { return await contentful.getEntryText('d1727368445870-2Xwf2Z3nc3ALJgWonGKSUx') }
    async getValuePropsButtonContent() { return contentful.getEntryText('d1727368445870-7mBPAdq6SYyk16gbz6H7xD') }
}

module.exports = HomeEquityLoanICBValuePropsTop