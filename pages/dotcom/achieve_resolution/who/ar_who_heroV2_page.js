/**
 * @author mhuang
 * @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class ARWhoHeroV2 extends HeroV2 {
    async getHeroTitleContent() { return await contentful.getEntryText('hqL9ybdM4EtqekROLckPX') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('4lyGbZfaHW7jYd2CLVaB88') }
    async getHeroButtonContent() { return await contentful.getEntryText('3tFi17igeydBnl1zqzDsmO') }
}

module.exports = ARWhoHeroV2