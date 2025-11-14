/**
 * @author mhuang
 * @date 02-09-2024
*/

const contentful = require('../../../../utils/contentful.js')
const { slugify } = require('../../../../utils/utils.js')
const BasePage = require('../../dotcom_base_page.js')
const { AUTHOR_LIMIT_DEFAULT } = require('../../../../utils/contentful_constants.js')
const cssData = require('../../../../data/dotcom/css_data.js')
const SharedMuiPagination = require('../../shared_components/shared_mui_pagination.js')
const utils = require('../../../../utils/utils.js')

class AuthorsListingPage extends BasePage {
    get pagePath() { return '/authors' }
    get pageInfo() {
        return {
            title: 'Authors' + this.titleSuffix
        }
    }

    // Selectors
    get title() { return $('[data-testid="title-divider-title"]') }
    get authorCards() { return $$('[data-testid="author-card"]') }
    get authorPhotoLink() { return '[data-testid="author-photo-link"]' }
    get authorRole() { return '[data-testid="author-role-text"]' }
    get authorName() { return '[data-testid="author-name-text"]' }
    get authorNameLink() { return '[data-testid="author-name-link"]' }
    get authorByline() { return '[data-testid="author-byline"]' }
    get authorViewProfile() { return '[data-testid="author-view-profile-text"]' }
    get authorViewProfileLink() { return '[data-testid="author-view-profile-link"]' }
    get paginationControls() { return $('[data-testid="author-list-pagination-controls"]') }

    // CSS Styles
    get titleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeMd) }
    get authorRoleCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.smallBold) }
    get authorNameCss() { return Object.assign({ color: cssData.colors.trueBlack }, cssData.globalTypo.heading.mediumBold) }
    get authorBylineCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }
    get authorViewProfileCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.smallBold) }

    // Text
    get viewProfileText() { return 'View Profile' }

    constructor() {
        super()
        this.sharedPagination = new SharedMuiPagination()
    }

    async isDisplayed() {
        await this.title.waitForDisplayed()
        await (await this.authorCards)[0].waitForDisplayed()
        await this.paginationControls.waitForDisplayed()
    }

    async validateStaticContent() {
        const { items: authorData } = await contentful.fetchAuthors()

        for (const [index, authorSelector] of (await this.authorCards).entries()) {
            const authorRoleText = authorData[index].fields.contentRole?.join(', ').toUpperCase()
            const slug = slugify(authorData[index].fields.authorName)
            // Validate the author card content
            await authorSelector.$(this.authorRole).validateText(authorRoleText)
            await authorSelector.$(this.authorName).validateText(authorData[index].fields.authorName)
            await authorSelector.$(this.authorByline).validateText(authorData[index].fields.authorByline)
            await authorSelector.$(this.authorViewProfile).validateText(this.viewProfileText)
            // Validate href content
            await authorSelector.$(this.authorPhotoLink).validateHref(slug)
            await authorSelector.$(this.authorNameLink).validateHref(slug)
            await authorSelector.$(this.authorViewProfileLink).validateHref(slug)
        }
    }

    async validateCTA() {
        const { items: authorData } = await contentful.fetchAuthors()
        for (const [index, authorSelector] of (await this.authorCards).entries()) {
            const slug = slugify(authorData[index].fields.authorName)
            const nameText = await authorSelector.$(this.authorName)
            const photoLink = await authorSelector.$(this.authorPhotoLink)
            const nameLink = await authorSelector.$(this.authorNameLink)
            const viewProfileLink = await authorSelector.$(this.authorViewProfileLink)

            const photoLinkHref = utils.removeQueryParameters(await photoLink.getAttribute('href'))
            const nameLinkHref = utils.removeQueryParameters(await nameLink.getAttribute('href'))
            const viewProfileLinkHref = utils.removeQueryParameters(await viewProfileLink.getAttribute('href'))
            await browser.addStep(`Validating photo, name, and view profile link is clickable for ${await nameText.getText()}`, await photoLink.isClickable() && await nameLink.isClickable() && await viewProfileLink.isClickable())
            await browser.addStep(`Validating photo, name, and view profile href is correct for ${await nameText.getText()}`, photoLinkHref === `/authors${slug}` && nameLinkHref === `/authors${slug}` && viewProfileLinkHref === `/authors${slug}`)

        }
        await this.sharedPagination.validateCTA(false)
    }

    async validateDefaultPaginationLimit() {
        const authorData = await contentful.fetchAuthors()
        const authorsTotalCount = authorData.total
        const authorCards = await this.authorCards
        const authorCardCount = authorCards.length

        // Validate the default author card limit
        // If the total authors is greater than the default limit, validate the default limit
        // Otherwise, validate the total authors
        if (authorsTotalCount > AUTHOR_LIMIT_DEFAULT) {
            await browser.addStep(`Validating default author card limit of ${AUTHOR_LIMIT_DEFAULT}`, authorCardCount === AUTHOR_LIMIT_DEFAULT)
        } else {
            await browser.addStep(`Validating default author card limit of ${authorsTotalCount}`, authorCardCount === authorsTotalCount)
        }
    }

    async validateCssStyle() {
        const firstAuthor = (await this.authorCards)[0]
        await browser.addStep('Validating title CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleCss))
        await browser.addStep('Validating Author Role Text CSS', await this.getFontStyle(await firstAuthor.$(this.authorRole)) == JSON.stringify(this.authorRoleCss))
        await browser.addStep('Validating Author Name Text CSS', await this.getFontStyle(await firstAuthor.$(this.authorName)) == JSON.stringify(this.authorNameCss))
        await browser.addStep('Validating Author Byline Text CSS', await this.getFontStyle(await firstAuthor.$(this.authorByline)) == JSON.stringify(this.authorBylineCss))
        await browser.addStep('Validating Author View Profile Link CSS', await this.getFontStyle(await firstAuthor.$(this.authorViewProfile)) == JSON.stringify(this.authorViewProfileCss))
    }
}

module.exports = AuthorsListingPage