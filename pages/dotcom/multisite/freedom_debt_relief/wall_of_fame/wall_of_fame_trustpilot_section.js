/**
* @author drodriguez
* @date 10-29-2025
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const contentful = require('../../../../../utils/contentful.js')

class WallOfFameTrustpilotSection extends BasePage {
    get componentName() { return 'FdrWallOfFameTrustpilotComponent' }

    async sectionEyebrowContent() { return await contentful.getEntryText('3MaBK5r1WeACfyKXl3mkeB') }
    async sectionTitleContent() { return await contentful.getEntryText('39agTVmVdKxVRVdjEdSCbI') }
    async sectionSubtitleContent() { return await contentful.getEntryText('WkAcOAZ5G1y9VycLjAHR1') }

    // element selectors
    getContainerLoc() { return '[data-testid="trustpilot-carousel-section"] [class*=TitleDivider]' }
    get sectionNameElem() { return $(`${this.getContainerLoc()} > p`) }
    get sectionTitleElem() { return $(`${this.getContainerLoc()} > h2`) }
    get sectionSubtitleElem() { return $(`${this.getContainerLoc()} > h3`) }

    get storiesTitle() { return $$('[data-testid*="member-story-item-title"]') }
    get storiesSubtitle() { return $$('[data-testid="member-story-item-subtitle"]') }
    get storiesBtn() { return $$('[data-testid="video-dialog-button"]') }

    async componentIsDisplayed() {
        await this.sectionTitleElem.waitForDisplayed()
    }

    async validateContent() {
        await this.componentIsDisplayed()

        await this.sectionNameElem.validateText((await this.sectionEyebrowContent()).toUpperCase())
        await this.sectionTitleElem.validateText(await this.sectionTitleContent())
        await this.sectionSubtitleElem.validateText(await this.sectionSubtitleContent())
    }
}

module.exports = WallOfFameTrustpilotSection

