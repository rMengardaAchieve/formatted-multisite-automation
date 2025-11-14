/**
* @author mhuang
* @date 09-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page')

class ResolveDebtValuePropsTwo extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 2 }
    async getTitleContent1() { return await contentful.getEntryText('2Z39KSIC5yfYYou4oS7xQa') }
    async getSectionContent() { return await contentful.getEntryText('KLwVQOwzufUt3BHyLuwjr') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('2VckUPdgaPRODuMa74ujtu') }

}

module.exports = ResolveDebtValuePropsTwo