/**
 * @author mhuang
 * @date 10-21-2022
*/

const contentful = require('../../../utils/contentful.js')
const utils = require('../../../utils/utils.js')
const SharedCarouselHelper = require('../components_helper/carousel_helper_page.js')

class MSCarousel extends SharedCarouselHelper {
    get prevArrowBtn() { return $('[data-testid="member-stories-carousel-control-prev"]') }
    get nextArrowBtn() { return $('[data-testid="member-stories-carousel-control-next"]') }
    get getSliderContainerLocator() { return '[data-testid="member-stories-carousel-container"]' }
    get storyCardTitles() { return $$('[data-testid="member-story-item-title"]') }

    async getStoryCardContent() { return await contentful.getEntryText('6RIIK8ZiXb0U7Q7FEG2RwU') }
    get videoCtaButton() { return $$('[data-testid="member-stories-carousel-container"] [data-testid="video-dialog-button"]') }
    get videoIFrame() { return $('[data-testid="iframe-container"] iframe[title="YouTube video player"]') }
    get videoIFrameExitButton() { return $('button[data-testid="icon-button"]') }

    get iFrameVideoLinks() {
        return (
            [
                'https://www.youtube.com/embed/y68FLtFIDBo',
                'https://www.youtube.com/embed/4Tbmsj5oeJ8',
                'https://www.youtube.com/embed/Cd7q6o1jex0',
                'https://www.youtube.com/embed/EjV8__3ww6c',
                'https://www.youtube.com/embed/kcZSl2DgJIY',
                'https://www.youtube.com/embed/lDBo7knOhb0'
            ]
        )

    }

    async validateContent() {
        let storyCardsContent = await this.getStoryCardContent()

        for (let i = 0; i < await storyCardsContent.length; i++) {
            await this.storyCardTitles[i].validateText(utils.removeAdditionalSpacing(storyCardsContent[i].cardTitle))
        }
    }

    async validateCTA() {
        let i = 0
        await this.scrollThroughPageToGetElementsLoaded()
        await $(this.getSliderContainerLocator).scrollIntoView({ behavior: 'smooth' })
        for (const elem of await this.videoCtaButton) {
            await this.clickWithFallback(await this.nextArrowBtn)
            await elem.waitForClickable()
            await this.clickWithFallback(await elem)
            await this.validateVideoCtaAndVideoFrame(await this.videoIFrame, await this.videoIFrameExitButton, this.iFrameVideoLinks[i++])
        }
    }
}

module.exports = MSCarousel