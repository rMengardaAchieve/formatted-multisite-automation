/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../shared_components/shared_personalized_experience_page.js')

class HomeV2ValueProps2 extends SharedPersonalizedExperience {    
    // contentful db
    getDefaultSectionIndex() { return 2 }
    async getEyebrowContent() { return await contentful.getEntryText('2cNmx5csMEuj1UHLRQRvzs') }
    async getTitleContent1() { return await contentful.getEntryText('DtZNfgAeqQfPoDEhogZFJ') }
    async getSectionContent() { return await contentful.getEntryText('4nk8NJgtQBAaRZquRImoZc') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('62bfkT1X1fLxyDo09tOZFK') }
}

module.exports = HomeV2ValueProps2