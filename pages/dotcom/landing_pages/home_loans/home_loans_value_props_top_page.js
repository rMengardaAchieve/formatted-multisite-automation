/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class HomeLoansValuePropsTop extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 1 }
    async getTitleContent1() { return await contentful.getEntryText('4DkZhYJzk8jdUwaiQTPVaP') }
    async getSectionContent() { return await contentful.getEntryText('zMjr0RVYCGBnj3dNI32UN') }
}

module.exports = HomeLoansValuePropsTop