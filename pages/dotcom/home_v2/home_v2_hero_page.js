/**
 * @author mhuang
 * @date 11-27-2023
*/

const HeroV2 = require('../shared_components/shared_herov2_page.js')
const contentful = require('../../../utils/contentful.js')

class HomeV2HeroV2 extends HeroV2 {
    async getHeroTitleContent() { return await contentful.getEntryText('5aG0ASgKiIBqbApNPVmFft') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('6B1u94DtxWn3BW1Lmz9az6') }
    async getHeroButtonContent() { return await contentful.getEntryText('kk6dIU7HuyvEC8jMnYk1q') }
}

module.exports = HomeV2HeroV2