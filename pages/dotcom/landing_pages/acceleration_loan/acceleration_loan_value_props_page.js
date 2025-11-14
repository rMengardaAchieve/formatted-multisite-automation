/**
* @author rmengarda
* @date 06-05-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedPersonalizedExperience = require('../../shared_components/shared_personalized_experience_page.js')

class AccelerationLoanValueProps extends SharedPersonalizedExperience {
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('2QJyvYrV8g8yLDnx0HChJ5') }
    async getTitleContent1() { return await contentful.getEntryText('5466Po9V5RaVrpe09Imnhs') }
    async getSectionContent() { return await contentful.getEntryText('2Iq3rIuKz3g3yoRpJx4moM') }
}

module.exports = AccelerationLoanValueProps