/**
 * @author mhuang
 * @date 10-21-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const contentful = require('../../../utils/contentful.js')
const utils = require('../../../utils/utils.js')

class MSStoryBlocks extends BasePage {
    get eyeBrow() { return $('h3[data-testid="story-block-eyebrow"]') }
    get eyeBrowText() { return 'Solutions' }
    get title() { return $('h2[data-testid="member-stories-story-block-title"]') }
    get titleText() { return ('Achieve’s solutions are built around your needs, not the other way around.') }
    get storyBlocks() { return $$('.StoryBlocks_content-box__XV_Pu') }
    getStoryBlockTitleByIndex(index) { return $(`[data-testid="story-block-title-${index}"]`) }
    getStoryBlockTextByIndex(index) { return $(`[data-testid='story-block-text-${index}']`) }
    getStoryBlockButtonByIndex(index) { return $(`[data-testid='story-block-button-${index}']`) }
    getStoryBlockButtonTextByIndex(index) { return $(`[data-testid='story-block-button-${index}'] > p`) }
    getStoryBlockBoxByIndex(index) { return $(`[data-testid="story-block-box-${index}"]`) }

    // CSS Styles
    get eyeBrowCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.smallBold) }
    get titleDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeMd) }
    get titleMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.mediumBold) }
    get storyBlockTitleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.mediumBold) }
    get storyBlockTextCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    async getStoryBlockContent() { return contentful.getEntryText('2Q4HfSkrRdmKzms2MM0UTC') }

    get storyBlockURLs() {
        return (
            [
                '/home-equity-loan',
                '/personal-loans',
                '/resolve-debt',
            ]
        )
    }

    async validateContent() {
        await browser.waitForPageToLoad()
        await this.eyeBrow.scrollIntoView()
        await this.eyeBrow.validateText(this.eyeBrowText.toUpperCase())
        await this.title.validateText(this.titleText)
        let storyBlockContent = await this.getStoryBlockContent()

        for (let i = 0; i < await this.storyBlocks.length; i++) {
            await (await this.getStoryBlockTitleByIndex(i)).scrollIntoView()
            await (await this.getStoryBlockTitleByIndex(i)).validateText(utils.removeAdditionalSpacing(storyBlockContent[i].cardTitle))
            await (await this.getStoryBlockTextByIndex(i)).validateText(utils.removeAdditionalSpacing(storyBlockContent[i].cardText))
            await (await this.getStoryBlockButtonTextByIndex(i)).validateText(utils.removeAdditionalSpacing(storyBlockContent[i].buttonContent.text))

        }
    }

    async validateCTA() {
        let storyBlockContent = await this.getStoryBlockContent()

        for (let i = 0; i < await this.storyBlocks.length; i++) {
            await this.getStoryBlockBoxByIndex(i).scrollIntoView()
            await this.getStoryBlockButtonByIndex(i).scrollIntoView()
            await this.getStoryBlockButtonByIndex(i).waitForClickable()
            await this.validateCtaButtonAndGoBack(await this.getStoryBlockButtonByIndex(i), storyBlockContent[i].buttonContent.href)
        }

    }

    async validateSectionStyle() {
        await browser.waitForPageToLoad()
        await this.eyeBrow.scrollIntoView()
        await browser.addStep('Validating Eyebrow CSS', await this.getFontStyle(await this.eyeBrow) == JSON.stringify(this.eyeBrowCss))

        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width768) {
            //Desktop
            await browser.addStep('Validating Title(Desktop) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleDesktopCss))
        } else {
            //Mobile
            await browser.addStep('Validating Title(Mobile) CSS', await this.getFontStyle(await this.title) == JSON.stringify(this.titleMobileCss))
        }

        for (let i = 0; i < await this.storyBlocks.length; i++) {
            await this.getStoryBlockTitleByIndex(i).scrollIntoView()
            await browser.addStep('Validating Story Block Title CSS', await this.getFontStyle(await this.getStoryBlockTitleByIndex(i)) == JSON.stringify(this.storyBlockTitleCss))
            await browser.addStep('Validating Story Block Content CSS', await this.getFontStyle(await this.getStoryBlockTextByIndex(i)) == JSON.stringify(this.storyBlockTextCss))
        }
    }
}

module.exports = MSStoryBlocks