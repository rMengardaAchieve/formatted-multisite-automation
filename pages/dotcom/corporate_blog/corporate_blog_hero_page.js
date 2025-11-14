/**
 * @author mhuang
 * @date 01-06-2023
*/

const contentful = require('../../../utils/contentful')
const SharedBlogHero = require('../shared_components/shared_blog_hero_page_.js')

class CorporateBlogHero extends SharedBlogHero {
    async getHeroTitleContent() { return await contentful.getEntryText('2CMpeY34oWP94jA6EVOfxz') }
    async getHeroHeaderContent() { return await contentful.getEntryText('5FeZEGtE9OJWUaK8XWx2uO') }
    async getHeroContent() { return await contentful.getEntryText('3x1dhO8GL1DlP2L2OXqdPO') }
}

module.exports = CorporateBlogHero