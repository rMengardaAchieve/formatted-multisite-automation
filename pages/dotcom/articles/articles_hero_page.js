/**
 * @author mhuang
 * @date 12-27-2022
*/

const contentful = require('../../../utils/contentful')
const SharedArticleHero = require('../shared_components/shared_blog_hero_page_')

class ArticleHero extends SharedArticleHero {
    async getHeroTitleContent() { return await contentful.getEntryText('4hhCugx1Fpeqwnh8OU4BuX') }
    async getHeroHeaderContent() { return await contentful.getEntryText('48RRY98RTdquISyajFbt9E') }
    async getHeroContent() { return await contentful.getEntryText('4tjoCNgVhU0MR6T1Uo3xpQ') }
}

module.exports = ArticleHero