/**
* @author drodriguez
* @date 10-27-2025
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const contentful = require('../../../../../utils/contentful.js')

class WallOfFameWatchStoriesSection extends BasePage {
    get componentName() { return 'FdrWallOfFameMemberStoriesCarouselComponent' }

    async sectionNameContent() { return await contentful.getEntryText('C5YeX4QGjUbbNqXS8zYhj') }
    async sectionTitleContent() { return await contentful.getEntryText('2GMSKDylDn0Kla3aL004V6') }
    async sectionSubtitleContent() { return await contentful.getEntryText('4VU8SBrulN72Z0D3kmQsLL') }

    async memberStoriesContent() { return await contentful.getEntryText('3XauO5M3ttPOM49ZRnThTl') }
    async memberStoriesCtaContent() { return await contentful.getEntryText('3UTFeJPs40zlcEHVC5lYEJ') }

    // element selectors
    get sectionNameElem() { return $('[data-testid="Client Testimonials"]') }
    get sectionTitleElem() { return $('[data-testid*="success stories"]') }
    get sectionSubtitleElem() { return $('[data-testid*="These reviews were filmed"]') }

    get storiesTitle() { return $$('[data-testid*="member-story-item-title"]') }
    get storiesSubtitle() { return $$('[data-testid="member-story-item-subtitle"]') }
    get storiesBtn() { return $$('[data-testid="video-dialog-button"]') }

    async componentIsDisplayed() {
        await this.sectionTitleElem.waitForDisplayed()
    }

    async validateContent() {
        await this.componentIsDisplayed()
        const storiesContent = await this.memberStoriesContent()
        const storiesCtaContent = await this.memberStoriesCtaContent()
        // Verifying titles
        for (const [index, elem] of await this.storiesTitle.entries()) {
            await elem.validateText(storiesContent[index].cardTitle)
        }
        // Verifying subtitles
        for (const [index, elem] of await this.storiesSubtitle.entries()) {
            await elem.validateText(storiesContent[index].cardText0)
        }
        // Verifying Btn
        for (const elem of await this.storiesBtn.values()) {
            await elem.validateText(storiesCtaContent.text)
        }
    }
}

module.exports = WallOfFameWatchStoriesSection

