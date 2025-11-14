/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class ValuePropsSection1 extends SharedPersonalizedExperience {

    async getTitleContent1() { return await contentful.getEntryText('Zq6v2S9Kz2pdx6jXzzQm8') }
    async getSectionContent() { return await contentful.getEntryText('3WNlxzlvAcSk1O9t638Z9j') }

    //Unique Section Methods
}

module.exports = ValuePropsSection1