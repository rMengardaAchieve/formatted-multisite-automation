/**
* @author mhuang
* @date 10-05-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../shared_components/shared_personalized_experience_page.js')

class DebtConsolidationValueProps2 extends SharedPersonalizedExperience {    
    // contentful db
    async getTitleContent1() { return await contentful.getEntryText('1tV9xDhiwF5HlwdhUG1NOT') }
    async getSectionContent() { return await contentful.getEntryText('45kkePl4dgwh9nXNj58N0L') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('1Vj6TSnYNgXdWzlKyanaCq') }

    // methods
    getDefaultSectionIndex() { return 2 }
}

module.exports = DebtConsolidationValueProps2