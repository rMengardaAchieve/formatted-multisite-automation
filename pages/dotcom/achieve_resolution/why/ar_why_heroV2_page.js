/**
 * @author mhuang
 * @date 10-06-23
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class ARWhyHeroV2 extends HeroV2 {
    async getHeroTitleContent() { return await contentful.getEntryText('7lN1bWyCqiHlC9R2A9ckjI') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('38eMst4WHJG8zbyJLumfgS') }
    async getHeroButtonContent() { return await contentful.getEntryText('16m8daaGn30h0KAqsturYj') }
}

module.exports = ARWhyHeroV2