/**
* @author mhuang
* @date 02-20-2024
*/

const contentful = require('../../../utils/contentful.js')

const SharedMuiPagination = require('../shared_components/shared_mui_pagination')

class AuthorsListingModulePage extends SharedMuiPagination {
    get defaultArticleLimit() { return 5 }

    get container() { return $('[data-testid="author-articles-paginated-section"]') }
    get title() { return $('[data-testid="author-article-title"]') }
    get articleListItems() { return $$('[data-testid="article-list-item"]') }

    get articleImageLink() { return ' [data-testid="article-photo-container"] a' }
    get articlePillLink() { return ' [data-testid="article-pill-container"] a' }
    get articleTitleLink() { return ' [data-testid="author-article-title-anchor"]' }
    get articleReadMoreLink() { return ' [data-testid="read-more-container"] a' }

    async validateCTA(authorName) {
        let articleData = await contentful.fetchArticlesByAuthor(authorName)
        await (await this.container).scrollIntoView()
        await this.validateCtaButtonAndGoBack(await this.articleListItems[0].$(this.articleImageLink), articleData[0].slug)
        await this.validateCtaButtonAndGoBack(await this.articleListItems[0].$(this.articlePillLink), articleData[0].slug)
        await this.validateCtaButtonAndGoBack(await this.articleListItems[0].$(this.articleTitleLink), articleData[0].slug)
        await this.validateCtaButtonAndGoBack(await this.articleListItems[0].$(this.articleReadMoreLink), articleData[0].slug)

        await super.validateCTA(true)
    }
}

module.exports = AuthorsListingModulePage
