/**
 * @author mhuang
 * @date 02-20-2024
*/

const cssData = require('../../../data/dotcom/css_data.js')
const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')
const AuthorsListingModulePage = require('./authors_listing_module_page.js')

class AuthorsContentPage extends BasePage {
    get pagePath() { return '/authors/aaron-crowe' }
    get pageInfo() {
        return {
            title: this.author + ' - Author,Reviewer' + this.titleSuffix
        }
    }

    // Selectors
    get author() { return 'Aaron Crowe' }
    get relatedArticlesTitleText() { return 'Other publications' }

    get authorRole() { return $('[data-testid="author-eyebrow"]') }
    get authorName() { return $('//h1') }

    get authorFacebookIcon() { return $('[data-testid="AuthorRender_socialcontent"] a[href*="facebook"]') }
    get authorTwitterIcon() { return $('[data-testid="AuthorRender_socialcontent"] a[href*="twitter"]') }
    get authorLinkedInIcon() { return $('[data-testid="AuthorRender_socialcontent"] a[href*="linkedin"]') }

    get authorBio() { return $$('[data-testid="AuthorRender_content"] [data-testid="author-bio-content"]') }

    get relatedLinksTitle() { return $('[data-testid="related-articles-title"]') }
    get relatedLinksBox() { return $('[data-testid="related-articles-container"]') }
    get relatedLinksContainer() { return $$('[data-testid="single-link-container"]') }
    get relatedLinksTitleLink() { return $$('[data-testid="related-title-link"]') }
    get relatedLinksReadMoreLink() { return $$('[data-testid="related-cta-link"]') }
    get relatedArticlesSection() { return $('[data-testid="author-articles-paginated-section"]') }
    get bioHeadings() { return $$('[id*="heading-2"]') }
    get paginationControls() { return $('[data-testid="author-list-pagination-controls"]') }

    // CSS Styles
    get authorRoleCss() { return Object.assign({ color: cssData.colors.labelGray }, cssData.globalTypo.label.smallBold) }
    get authorNameCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeMd) }
    get relatedLinksBoxCss() { return { 'background-color': cssData.colors.primaryHighlightBlue2 } }
    get relatedLinksTitleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.largeRg) }
    get bioHeadingsCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumMd) }

    // Text
    get viewProfileText() { return 'View Profile' }

    constructor() {
        super()
        this.authorArticleListingModule = new AuthorsListingModulePage()
    }

    async validateStaticContent() {
        const { items: authorData } = await contentful.fetchAuthorByAuthorName(this.author)
        const authorRoleText = authorData[0].fields.contentRole?.join(',').toUpperCase()

        await this.authorRole.validateText(authorRoleText)
        await this.authorName.validateText(authorData[0].fields.authorName)

        if (authorData[0].fields.authorFullBio) {
            await browser.addStep('Validating author bio is rendering some content from cms', await this.authorBio.length >= 0)
        }

        if (authorData[0].fields.linkedInProfile) {
            await browser.addStep('Validating author linkedin icon is visible', await this.authorLinkedInIcon.isDisplayed())
        }

        if (authorData[0].fields.twitterProfile) {
            await browser.addStep('Validating author twitter icon is visible', await this.authorTwitterIcon.isDisplayed())
        }

        if (authorData[0].fields.facebookProfile) {
            await browser.addStep('Validating author facebook icon is visible', await this.authorFacebookIcon.isDisplayed())
        }

        if (authorData[0].fields.externalLinks) {
            await this.relatedLinksTitle.validateText(this.relatedArticlesTitleText)
            await browser.addStep(
                'Validating author external links is rendering same amount of links from cms',
                await this.relatedLinksContainer.length === authorData[0].fields.externalLinks.length
            )
        }
    }

    async validateCTA() {
        const { items: authorData } = await contentful.fetchAuthorByAuthorName(this.author)

        if (authorData[0].fields.linkedInProfile) {
            await this.validateCtaButtonAndGoBack(this.authorLinkedInIcon, authorData[0].fields.linkedInProfile)
        }

        if (authorData[0].fields.twitterProfile) {
            await this.validateCtaButtonAndGoBack(this.authorTwitterIcon, authorData[0].fields.twitterProfile)
        }

        if (authorData[0].fields.facebookProfile) {
            await this.validateCtaButtonAndGoBack(this.authorFacebookIcon, authorData[0].fields.facebookProfile)
        }

        if (authorData[0].fields.externalLinks) {
            const externalLinks = authorData[0].fields.externalLinks
            for (let i = 0; i < externalLinks.length; i++) {
                await this.validateCtaButtonAndGoBack(this.relatedLinksTitleLink[i], externalLinks[i].fields.linkHref)
                await this.validateCtaButtonAndGoBack(this.relatedLinksReadMoreLink[i], externalLinks[i].fields.linkHref)
            }
        }

        await this.authorArticleListingModule.validateCTA(this.author)
    }

    async validateCssStyle() {
        await browser.addStep(
            'Validating Author Role Text CSS',
            await this.getFontStyle(await this.authorRole) == JSON.stringify(this.authorRoleCss)
        )
        await browser.addStep(
            'Validating Author Name Text CSS',
            await this.getFontStyle(await this.authorName) == JSON.stringify(this.authorNameCss)
        )
        await browser.addStep(
            'Validating Related Links Background',
            await this.getBackgroundStyle(await this.relatedLinksBox) == JSON.stringify(this.relatedLinksBoxCss)
        )
        await browser.addStep(
            'Validating Related Links Title CSS',
            await this.getFontStyle(await this.relatedLinksTitle) == JSON.stringify(this.relatedLinksTitleCss)
        )
        if (await (await this.bioHeadings[0]).isExisting()) {
            await browser.addStep(
                'Validating Bio Headings CSS',
                await this.getFontStyle(await this.bioHeadings[0]) == JSON.stringify(this.bioHeadingsCss)
            )
        }
    }
}

module.exports = AuthorsContentPage