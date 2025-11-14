/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const contentful = require('../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../shared_components/shared_personalized_experience_page.js')

class HPPersonalizedExperience extends SharedPersonalizedExperience {

    get titleContent1() { return 'You can reach your financial goals.' }
    get titleContent2() { return 'We’ll be with you all the way.' }

    async getSectionContent() {
        return await contentful.getEntryText('76xuCvbzsVFcN0LG9ODW3c')
    }
    async getValuePropsButtonContent() { return await contentful.getEntryText('3bQe734MHe4ZIyBFp4ySEx') }
    //Unique Section Methods
    async validateTitle() {
        await this.title1.validateText(this.titleContent1)
        await this.title2.validateText(this.titleContent2)
    }
}

module.exports = HPPersonalizedExperience