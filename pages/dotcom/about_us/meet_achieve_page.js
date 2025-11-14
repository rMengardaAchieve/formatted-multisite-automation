/**
 * @author drodriguezFDR
 * @date 07-25-2022
*/

const BasePage = require('../dotcom_base_page')
const contentful = require('../../../utils/contentful.js')

class MeetAchieve extends  BasePage{
    get title() { return $('[data-testid="about-us-hero-title"]') }
    get subtitle() { return $('[data-testid="about-us-hero-subtitle"]') }

    async getTitleText() { return await contentful.getEntryText('vhTLHDwGsHBrIPKNX01cT') }
    async getSubtitleText() { return await contentful.getEntryText('7uMwToLd4HoazLXou14fAI') }

    //Method
    async validateContent() {
        await this.title.waitForDisplayed()
        await (await this.title).validateText((await this.getTitleText())[0])
        await (await this.subtitle).validateText((await this.getSubtitleText()).toString().trim())
    }
}

module.exports = MeetAchieve