/**
 * @author mhuang
 * @date 09-04-2024
*/

const contentful = require('../../../../utils/contentful')
const HeroV2 = require('../../shared_components/shared_herov2_page')

class HomeEquityLoanHero extends HeroV2 {
    async getHeroTitleContent() { return await contentful.getEntryText('2f3xFTt7kJsMIAylHpqjVS') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('19tJH61kjC4vq1q2rGci6o') }
    async getHeroEyebrowContent() { return await contentful.getEntryText('01QT4aHo8YVs3V2EYEC4X7') }
    async getHeroButtonContent() { return await contentful.getEntryText('Ym0CkX6bl9LR4Ce5Q8NGo') }
    async getHeroSliderConfig() { return await contentful.getEntryText('1qmUrPzYynp0UJ0QnDptsd') }
}

module.exports = HomeEquityLoanHero