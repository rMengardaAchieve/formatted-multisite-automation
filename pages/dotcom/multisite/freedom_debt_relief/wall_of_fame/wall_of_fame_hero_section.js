/**
* @author drodriguez
* @date 10-27-2025
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const contentful = require('../../../../../utils/contentful.js')

class WallOfFameHeroSection extends BasePage {
    get componentName() { return 'FdrWallOfFameHeroComponent' }

    async hashTagContent() { return await contentful.getEntryText('4EseaIMYbNh1szXm8dWOfP') }
    async titleContent() { return await contentful.getEntryText('5zrVRDBqrmf0i85IC2YUw9') }
    async subtitleContent() { return await contentful.getEntryText('4uD9d2qT9guUzItXjw4eE6') }
    async disclaimerContent() { return await contentful.getEntryText('5or1hazPDOqxBm00kl9dEL') }
    async imgBubblesContent() { return await contentful.getEntryText('5NfUQB8r78xJ3jnaZUxT1V') }

    // element selectors
    getContainerTestId() { return '[data-testid="wall-of-fame-hero-section"]' }
    get hashTabElem() { return $('[data-testid="#breakupwithdebt"]') }
    get titleElem() { return $('//h1') }
    get subtitleElem() {
        return $(`${this.getContainerTestId()} [data-testid*="million"]`)
    }
    get actualClientElem() {
        return $(`${this.getContainerTestId()} [data-testid*="Actual client"]`)
    }
    get bubblesElem() { return $$('//section[@data-testid="wall-of-fame-hero-section"]/div[2]/div/p') } // To add data-testid on app code

    async componentIsDisplayed() {
        await this.titleElem.waitForDisplayed()
        await this.actualClientElem.waitForDisplayed()
    }

    async validateContent() {
        await this.componentIsDisplayed()
        await this.hashTabElem.validateText((await this.hashTagContent()).toUpperCase())
        await this.titleElem.validateText(await this.titleContent())
        await this.subtitleElem.validateText(await this.subtitleContent())
        await this.actualClientElem.validateText(await this.disclaimerContent())

        const bubbleContent = await this.imgBubblesContent()
        await browser.addStep(`Verifying hero section has ${bubbleContent.bubbles.length} bubbles`,
            await this.bubblesElem.length == bubbleContent.bubbles.length
        )

        for (const [index, elem] of await this.bubblesElem.entries()) {
            await elem.validateText(await bubbleContent.bubbles[index].text)
        }
    }
}

module.exports = WallOfFameHeroSection