/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class ValuePropsSection2 extends SharedPersonalizedExperience {
    getDefaultSectionIndex() { return 2 }

    async getTitleContent1() { return await contentful.getEntryText('2Wu2V68YxdWswhiwOfEZj2') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_pl'}
    async getSectionContent() { return await contentful.getEntryText('4qIro7wSo8ynIxfD7bqoEd') }
    async getValuePropsButtonContent() { return await contentful.getEntryText('2uJtcD8WnfYEBUyn1vbYGS') }
    //Unique Section Methods
}

module.exports = ValuePropsSection2