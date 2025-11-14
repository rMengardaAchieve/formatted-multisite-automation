/**
* @author mhuang
* @date 11-27-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../shared_components/shared_personalized_experience_page.js')

class HomeV2ValueProps1 extends SharedPersonalizedExperience {    
    // contentful db
    async getTitleContent1() { return await contentful.getEntryText('6JjNbocF9qAVZ862CVCSO2') }
    async getSectionContent() { return await contentful.getEntryText('5YkBZ9Kkhh8n6wZmXP3lJe') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('5lWF1h90wyURYjxBhIZWDz') }
}

module.exports = HomeV2ValueProps1