/**
* @author mhuang
* @date 12-20-2022
*/

const SharedFullFaqHero = require('../../../shared_components/shared_full_faq_hero_page.js')
const contentful = require('../../../../../utils/contentful.js')

class FullFaqHero extends SharedFullFaqHero {
    async getHeroTitleContent() { return await contentful.getEntryText('3lo4MgZbTMiUZJnAnI1LVO') }
    async getHeroHeaderContent() { return await contentful.getEntryText('5xqmsxrB0ixO6XZIpdevkJ') }
    async getHeroContent() { return await contentful.getEntryText('BV9yxPoxmX8hckjQbaUh5') }
    async getHeroButtonContent() { return await contentful.getEntryText('5Wv1jfutlFHOy1Ipo4TeZ') }
}

module.exports = FullFaqHero
