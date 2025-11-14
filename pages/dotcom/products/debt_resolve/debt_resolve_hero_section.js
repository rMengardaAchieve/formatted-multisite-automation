/**
 * @author mhuang
 * @date 09-04-2024
*/

const contentful = require('../../../../utils/contentful')
const HeroV2 = require('../../shared_components/shared_herov2_page')

class ResolveDebtHero extends HeroV2 {
    async getHeroTitleContent() { return await contentful.getEntryText('6ZqNswHjSxukbTrK0cXNEG') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('7gA4bF81lXR5wu3JfZfCyE') }
    async getHeroEyebrowContent() { return await contentful.getEntryText('3mIV02RBn21suGw0j4DLmM') }
    async getHeroButtonContent() { return await contentful.getEntryText('5EMNDIJF6NDcuM9SPlyZEo') }
    async getHeroSliderConfig() { return await contentful.getEntryText('FAhYX93ePXMgp9RBPp8qy') }
}

module.exports = ResolveDebtHero