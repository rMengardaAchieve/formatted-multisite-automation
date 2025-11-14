/**
 * @author mhuang
 * @date 01-06-2023
*/

const contentful = require('../../../utils/contentful')
const SharedBlogHero = require('../shared_components/shared_blog_hero_page_.js')

class ConsumerBlogHero extends SharedBlogHero {
    getHeroTitleContent() { return contentful.getEntryText('7rkEITEA5KdKwyQi3jiqwf') }
    getHeroHeaderContent() { return contentful.getEntryText('35a1bSAKxAmTKzHSODn8sp') }
    getHeroContent() { return contentful.getEntryText('5r6j5SbtRvJGvoR8qoPMyt') }
}

module.exports = ConsumerBlogHero