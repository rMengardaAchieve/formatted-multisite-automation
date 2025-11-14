/**
* @author mhuang
* @date 12-17-2024
*/

const contentful = require('../../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../../shared_components/shared_personalized_experience_page.js')

class HomeEquityMpValueProps1 extends SharedPersonalizedExperience {
    async getTitleContent1() { return contentful.getEntryText('4TzdfGNtrlEkWBo8MKOdSY') }
    async getSectionContent() { return contentful.getEntryText('6zrfm2OnE4dTrB7YTy60My') }
}

module.exports = HomeEquityMpValueProps1