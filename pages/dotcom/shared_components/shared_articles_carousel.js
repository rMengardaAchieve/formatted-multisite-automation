/**
* @author mhuang
* @date 08/09/23
*/

const { slugify } = require('../../../utils/utils.js')
const BasePage = require('../dotcom_base_page.js')

class SharedArticlesCarousel extends BasePage {

    get componentName() { return 'SharedArticlesCarousel' }

    get breakPoint() { return 1280 }
    get articlesCarouselSection() { return $('[data-testid="ArticlesCarousel_section"]') }
    get articlesCarouselTitle() { return $('[data-testid="ArticlesCarousel_section"] [data-testid="title-divider-title"]') }
    get carouselContainer() { return $('[data-testid="press-carousel-more-resources-carousel-container"]') }
    getCarouselArticleItemByIndex(index) { return (`[data-testid="press-carousel-more-resources-carousel-container"] > div:nth-of-type(${index})`) }
    async getCarouselArticleItemAllLinks(articleItemContainer) { return $(`${articleItemContainer} a`) }

    get cardCategoryLink() { return $$('a:has([data-testid="card-category"])') }
    get cardCategory() { return $$('[data-testid="card-category"]') }
    get cardTitles() { return $$('[data-testid="ArticlesCarousel_section"] [data-testid="card-title"]') }
    get cardTexts() { return $$('[data-testid="card-text"]') }

    get cardArticleLink() { return $$('[data-testid="article-card-link"]') }
    get cardArticleLinkTextContent() { return 'Read the article' }
    get viewMoreArticlesCta() { return $('a:has([data-testid="ArticlesCarousel_link"])') }
    get articleCarouselNextButton() { return $('[data-testid="press-carousel-more-resources-carousel-control-next"]') }
    get articleCarouselPrevButton() { return $('data-testid="press-carousel-more-resources-carousel-control-prev"') }

    get articleHref() { return ('/learn') }

    async componentIsDisplayed() {
        await this.articlesCarouselSection.waitForDisplayed()
        await this.articlesCarouselTitle.waitForDisplayed()
    }

    async validateContent() {
        await (await this.articlesCarouselTitle).scrollIntoView({ block: 'center' })
        await this.articlesCarouselTitle.validateText(await this.getArticlesCarouselTitle())

        let articlesContent = await this.getArticlesCarouselPageSection()
        let cardCategory = await this.cardCategory
        let cardTitles = await this.cardTitles
        let cardTexts = await this.cardTexts

        for (let i = 0; i < articlesContent.length; i++) {
            await cardCategory[i].validateText((articlesContent[i].primaryCategory).toUpperCase())
            await cardTitles[i].validateText(articlesContent[i].title.trim())
            let cardCopy = articlesContent[i].hook ? articlesContent[i].hook : articlesContent[i].subTitle
            await cardTexts[i].validateText(cardCopy.trim())
        }

        if (await (await this.viewMoreArticlesCta).isExisting()) {
            await this.viewMoreArticlesCta.validateText((await this.viewAllArticlesLink()).text)
        }
    }

    async validateCTA() {
        await (await this.articlesCarouselTitle).scrollIntoView({ block: 'center' })
        let articlesContent = await this.getArticlesCarouselPageSection()

        for (let i = 0; i < articlesContent.length; i++) {
            if (i === 3) { break } // Do not need to test for more than 3 articles in this carousel - takes too long
            let pageSlug = this.articleHref + slugify(articlesContent[i].primaryCategory)
            let articleSlug = pageSlug + slugify(articlesContent[i].slug)
            let articleContainerLinks = await this.getCarouselArticleItemAllLinks(this.getCarouselArticleItemByIndex(i + 1))
            await (await this.carouselContainer).scrollIntoView({ block: 'center' })

            if (!(await articleContainerLinks.isClickable())) {
                await (await this.articleCarouselNextButton).jsClick()
                await articleContainerLinks.waitForClickable()
            }

            await this.validateCtaButtonAndGoBack(articleContainerLinks, articleSlug, true)
            await this.componentIsDisplayed()
        }

        if (await (await this.viewMoreArticlesCta).isExisting()) {
            await this.validateCtaButtonAndGoBack(this.viewMoreArticlesCta, (await this.viewAllArticlesLink()).href)
            await this.componentIsDisplayed()
        }
    }
}

module.exports = SharedArticlesCarousel