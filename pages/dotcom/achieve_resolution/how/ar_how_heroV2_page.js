/**
 * @author mhuang
 * @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class ARHowHeroV2 extends HeroV2 {
    async getHeroTitleContent() { return await contentful.getEntryText('2gLP8GUfUIQNfeTes8S4Vf') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('2om6O6oFmphBtpd83bei3H') }
    async getHeroButtonContent() { return await contentful.getEntryText('p6mYUvuvt0yyDYoD5HKhH') }
}

module.exports = ARHowHeroV2