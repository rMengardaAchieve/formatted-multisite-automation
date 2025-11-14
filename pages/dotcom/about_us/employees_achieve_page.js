/**
 * @author drodriguezFDR
 * @date 07-25-2022
*/

const BasePage = require('../dotcom_base_page')
const contentful = require('../../../utils/contentful.js')
const utils = require('../../../utils/utils')

class AboutEmployees extends BasePage {
    get mobileCssBreakpoint() { return 1024 }
    get title() { return $('(//section[contains(@class,"AboutEmployeeResourceGroups")]/div)//*[@data-testid="title-divider-title"]') }
    get subtitle() { return $('(//section[contains(@class,"AboutEmployeeResourceGroups")]/div)//*[@data-testid="title-divider-subtitle"]') }

    get erpCards() { return $$('[data-testid="about-erp-grid-card-container"] > div') }
    async getErpCardTitleByIndex(index) { return $(`[data-testid="about-erp-grid-card-${index}"] [data-testid="card-title"]`) }
    async getErpCardTextByIndex(index) { return $(`[data-testid="about-erp-grid-card-${index}"] [data-testid="card-subtitle"]`) }

    async getTitleText() { return await contentful.getEntryText('24WoqS7wZM6xMtyAxMZyjj') }
    async getSubtitleText() { return await contentful.getEntryText('3IlXymM6DIrisBmcvYE1QL') }
    async getErpContent() { return await contentful.getEntryText('os43QBwZBeXdgT7rMk9KT') }

    //Method
    async validateContent() {
        await this.title.waitForDisplayed()
        await (await this.title).validateText((await this.getTitleText())[0])
        await (await this.subtitle).validateText(await this.getSubtitleText())
        let erpContent = await this.getErpContent()
        
        await browser.addStep(`Validating employess cards length is equal to ${erpContent.length}`, (erpContent.length === await (await this.erpCards).length))
        for (const [index] of (await this.erpCards).entries()) {
            await (await this.getErpCardTitleByIndex(index)).validateText(utils.removeAdditionalSpacing(erpContent[index].cardTitle))
            await (await this.getErpCardTextByIndex(index)).validateText(utils.removeAdditionalSpacing(erpContent[index].cardText))
        }
    }
}

module.exports = AboutEmployees