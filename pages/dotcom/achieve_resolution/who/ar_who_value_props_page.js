/**
* @author mhuang
* @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class ARWhoValueProps extends SharedPersonalizedExperience {    
    // contentful db
    async getTitleContent1() { return await contentful.getEntryText('6RYoX9l0sscH24Y2TlTwKC') }
    async getEyebrowContent() { return await contentful.getEntryText('5OkSJM3BQhdTquwUyk9UpD') }
    async getSectionContent() { return await contentful.getEntryText('4wa7LlvgCo9KVq7chneoOP') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('3xM9PnG1Qhnx5sEO1UhSPE') }
}

module.exports = ARWhoValueProps