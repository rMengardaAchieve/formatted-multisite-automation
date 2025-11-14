/**
 * @author mhuang
 * @date 10-21-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const contentful = require('../../../utils/contentful.js')
const utils = require('../../../utils/utils.js')

class MSFeaturedStory extends BasePage {
    get eyeBrow() { return $$('[data-testid="featured-story-eyebrow"]')[1] } //there's another item with the same data-testid on the member stories section
    async getEyeBrowText() { return await contentful.getEntryText('1ZXuJfRvTdkdIY5dSsKf6') }
    get featureStoryTitle() { return $('[data-testid="featured-story-title"]') }
    async getFeatureStoryTitleText() { return await contentful.getEntryText('4B1aG3PCFMtn1cO7KwHh1X') }

    get featuredStoryBody() { return $$('p[data-testid="featured-story-body"]') }
    async getFeaturedStoryBodyContent() { return await contentful.getEntryText('6O4WCz8YSnylnNMvAMn8Dg') }
    get featuredStoryQuote() { return $('p[data-testid="featured-story-quote"]') }
    async getFeaturedStoryQuoteText() { return await contentful.getEntryText('ZSVPTOrCCaQKnnVCuUXwj') }

    // CSS Styles
    get eyeBrowCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.smallBold) }
    get featureStoryTitleDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeBold) }
    get featureStoryTitleMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.mediumBold) }
    get featureStoryBodyCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }
    get featuredStoryQuoteDesktopCss() { return Object.assign({ color: cssData.colors.white }, { ...cssData.globalTypo.display.xlargeRg, 'font-weight': '300' }) }
    get featuredStoryQuoteMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.heading.largeRg) }

    async validateContent() {
        let featuredStoryContent = await this.getFeaturedStoryBodyContent()
        await this.eyeBrow.validateText((await this.getEyeBrowText()).toUpperCase())
        await this.featureStoryTitle.validateText(await this.getFeatureStoryTitleText())
        let contentIndex = 0 //Real index skipping elements with empty values
        for (const elem of (await this.featuredStoryBody).values()) {

            if (await (await elem).getText() != ' ') {
                expect(utils.removeAdditionalSpacing(await elem.getText())).toEqual(utils.removeAdditionalSpacing(featuredStoryContent[contentIndex])) //Using expect to fix the element text format.
                contentIndex++
            }
        }

        await this.featuredStoryQuote.validateText(utils.removeAdditionalSpacing(await this.getFeaturedStoryQuoteText()))
    }

    async validateSectionStyle() {
        await browser.addStep('Validating Eyebrow CSS', await this.getFontStyle(await this.eyeBrow) == JSON.stringify(this.eyeBrowCss))
        for (const elem of await this.featuredStoryBody) {
            await browser.addStep('Validating Featured Story Body CSS', await this.getFontStyle(await elem) == JSON.stringify(this.featureStoryBodyCss))
        }

        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width768) {
            await browser.addStep('Validating Featured Story Title(Desktop) CSS', await this.getFontStyle(await this.featureStoryTitle) == JSON.stringify(this.featureStoryTitleDesktopCss))
            await browser.addStep('Validating Featured Story Quote(Desktop) CSS', await this.getFontStyle(await this.featuredStoryQuote) == JSON.stringify(this.featuredStoryQuoteDesktopCss))
        } else {
            await browser.addStep('Validating Featured Story Title(Mobile) CSS', await this.getFontStyle(await this.featureStoryTitle) == JSON.stringify(this.featureStoryTitleMobileCss))
            await browser.addStep('Validating Featured Story Quote(Mobile) CSS', await this.getFontStyle(await this.featuredStoryQuote) == JSON.stringify(this.featuredStoryQuoteMobileCss))
        }
    }
}

module.exports = MSFeaturedStory