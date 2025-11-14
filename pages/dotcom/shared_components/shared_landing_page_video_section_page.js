/**
* @author rmengarda
* @date 05-19-2025
*/

const { ONE_SEC } = require('../../../data/constants/time.js')
const BasePage = require('../dotcom_base_page.js')
class LandingPageVideoSection extends BasePage {
    get componentName() { return 'SharedLandingPageVideoSection' }

    get videoSection() { return ('[data-testid="AboutUsVideo_section"]') }
    get eyebrow() { return $(this.videoSection + ' [data-testid="title-divider-eyebrow"]') }
    get title() { return $(this.videoSection + ' [data-testid="title-divider-title"]') }
    get subtitle() { return $(this.videoSection + ' [data-testid="title-divider-subtitle"]') }
    get disclaimer() { return $(this.videoSection + ' [data-testid="title-divider-disclaimer"]') }
    get iFrameYoutube() { return $(this.videoSection + ' iframe[src*="youtube"]') }
    get gridItemsTitle() { return $$('[data-testid="video-title"]') }
    get gridItemsSubtitle() { return $$('[data-testid="video-stat"]') }

    async validateContent() {
        await $(this.videoSection).scrollIntoView({ block: 'center' })
        await this.eyebrow.validateText(await this.getVideoEyebrowContent())
        await this.title.validateText(await this.getVideoTitleContent())
        if (await this.subtitle.isExisting()) {
            await browser.addStep(
                'Validate subtitle text',
                (await this.subtitle.getText()).normalize().trim()
                ===
                (await this.getVideoSubtitleContent())[0].normalize().trim())
        }
        await this.disclaimer.validateText(await this.getVideoDisclaimerContent())
        await browser.addStep('Validate that youtube player is displayed', await this.iFrameYoutube.waitForDisplayed({ timeout: ONE_SEC }))

        for (const [index, map] of (await this.getVideoStatsGrid()).entries()) {
            if (index % 2 === 0) {
                await (await this.gridItemsTitle)[Math.floor(index / 2)].validateText(map.textContent)
            } else {
                await (await this.gridItemsSubtitle)[Math.floor(index / 2)].validateText(map.textContent)
            }
        }
    }
}

module.exports = LandingPageVideoSection