/**
* @author mhuang
* @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class ARWhyValueProps extends SharedPersonalizedExperience {    
    // contentful db
    async getTitleContent1() { return await contentful.getEntryText('298OxGFnecUO2WFmv3x8Le') }
    async getEyebrowContent() { return await contentful.getEntryText('3bHJMHpCZSS0BvCYbDKLhS') }
    async getSectionContent() { return await contentful.getEntryText('23yz63day7AnW0jiSRg8dx') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('4wxgpejHACT4nykJkHm56y') }
}

module.exports = ARWhyValueProps