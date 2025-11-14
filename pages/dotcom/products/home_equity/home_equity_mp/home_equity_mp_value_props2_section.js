/**
* @author mhuang
* @date 12-17-2024
*/

const contentful = require('../../../../../utils/contentful')
const SharedPersonalizedExperience = require('../../../shared_components/shared_personalized_experience_page')

class HomeEquityMpValueProps2 extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 2 }

    async getTitleContent1() { return await contentful.getEntryText('6sinqcnjrcqDsPdYGwHMWC') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_hl' }
    async getSectionContent() { return await contentful.getEntryText('5AdeCcwb4ha56SnCzqzrg') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('75cHZQJtQBQuUV9oyu4J8f') }
}

module.exports = HomeEquityMpValueProps2