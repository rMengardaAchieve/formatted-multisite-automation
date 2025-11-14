/**
* @author rmengarda
* @date 06-05-2025
*/

const { ONE_SEC } = require('../../../../data/constants/time.js')
const contentful = require('../../../../utils/contentful.js')
const BasePage = require('../../dotcom_base_page.js')

class AccelerationLoanVideoSection extends BasePage {
    async getVideoEyebrowContent() { return await contentful.getEntryText('57h0jETfSULASQNsycedzy') }
    async getVideoSubtitleContent() { return await contentful.getEntryText('2cCErEDxwPu2qHVg1S4lH2') }
    async getVideoTitleContent() { return await contentful.getEntryText('6vFElqxfZfZmgUwStlEP2j') }
    async getVideoContent() { return await contentful.getEntryText('6F6H9KvhBpoRbOiFLGf599') }
    async getVideoStatsGrid() { return await contentful.getEntryText('2S37bv7lyKKq0HCxJqPMfs') }

    // selectors
    get videoSection() { return ('[data-testid="AboutUsVideo_section"]') }
    get eyebrow() { return $(this.videoSection + ' [data-testid="title-divider-eyebrow"]') }
    get title() { return $(this.videoSection + ' [data-testid="title-divider-title"]') }
    get iFrameYoutube() { return $(this.videoSection + ' iframe[src*="youtube"]') }
    get videoPlayer() { return $('[aria-label="YouTube Video Player"]') }
    get videoPlayerButton() { return $('[data-testid="iframe-container"] [data-testid="play-button"]') }

    async validateContent() {
        await $(this.videoSection).scrollIntoView({ block: 'center' })
        await this.eyebrow.validateText(await this.getVideoEyebrowContent())
        await this.title.validateText(await this.getVideoTitleContent())
        await this.clickWithFallback(this.videoPlayerButton)
        await browser.pause(1000) // Account for animation
        await browser.addStep('Validate that youtube player is displayed', await this.iFrameYoutube.waitForDisplayed({ timeout: ONE_SEC }))
    }
}

module.exports = AccelerationLoanVideoSection