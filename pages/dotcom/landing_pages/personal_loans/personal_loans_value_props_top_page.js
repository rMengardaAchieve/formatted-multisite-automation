/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class PersonalLoansValuePropsTop extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 1 }
    async getTitleContent1() { return await contentful.getEntryText('2WdrZ29WSMUOaIKEWMC6LT') }
    async getSectionContent() { return await contentful.getEntryText('1oMJS0dwdFiOlQHgOHgS3H') }
}

module.exports = PersonalLoansValuePropsTop