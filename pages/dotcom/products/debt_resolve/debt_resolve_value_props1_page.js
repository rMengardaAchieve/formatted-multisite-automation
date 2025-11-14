/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')
const contentful = require('../../../../utils/contentful.js')

class ResolveDebtValuePropsOne extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 1 }
    async getTitleContent1() { return await contentful.getEntryText('1KHNX8KuHZbcsARgd3nXmi') }
    async getSectionContent() { return await contentful.getEntryText('1VtA0QClKnGR7PjBis8KUc') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('6I0iV1Ajquiot1O7fCw78i') }

}

module.exports = ResolveDebtValuePropsOne