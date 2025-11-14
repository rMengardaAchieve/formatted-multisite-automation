/**
 * @author drodriguezFDR
 * @date 07-25-2022
*/

const BasePage = require('../dotcom_base_page')
const contentful = require('../../../utils/contentful.js')

class AchieveVideo extends BasePage {
    getSectionContent() { return '//section[@data-testid="AboutUsVideo_section"]' }
    get title() { return $(`${this.getSectionContent()}//*[@data-testid="title-divider-title"]`) }
    get subtitle() { return $('[data-testid="title-divider-disclaimer"]') }

    async titleText() { return await contentful.getEntryText('OyVhcl0sOJVd3RU8r4daV') }
    async subtitleText() { return await contentful.getEntryText('5R4W2IV34PfjfYBn37ARfg') }

    //Method
    async validateContent() {
        await this.title.waitForDisplayed()

        await (await this.title).validateText(await this.titleText())
        await (await this.subtitle).validateText(await this.subtitleText())
    }
}

module.exports = AchieveVideo