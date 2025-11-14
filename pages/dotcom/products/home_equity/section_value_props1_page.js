/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class ValuePropsSection1 extends SharedPersonalizedExperience {

    async getTitleContent1() { return contentful.getEntryText('d1727368445870-6qhMlY4tCBSt749W7uLOBu') }
    async getSectionContent() { return contentful.getEntryText('d1727368445870-2Xwf2Z3nc3ALJgWonGKSUx') }
    async getValuePropsButtonContent() { return contentful.getEntryText('d1727368445870-7mBPAdq6SYyk16gbz6H7xD') }

    //Unique Section Methods
}

module.exports = ValuePropsSection1