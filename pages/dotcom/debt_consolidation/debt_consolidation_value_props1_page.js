/**
* @author mhuang
* @date 06-09-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../shared_components/shared_personalized_experience_page.js')

class DebtConsolidationValueProps1 extends SharedPersonalizedExperience {    
    // contentful db
    async getTitleContent1() { return await contentful.getEntryText('54MzT12RrAyhkxfW8x1rX9') }
    async getSectionContent() { return await contentful.getEntryText('64js9sxq7wp15dxRA7cRsW') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('1Vj6TSnYNgXdWzlKyanaCq') }
}

module.exports = DebtConsolidationValueProps1