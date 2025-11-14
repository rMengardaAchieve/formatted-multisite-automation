/**
* @author mhuang
* @date 01-25-2023
*/

const contentful = require('../../../utils/contentful.js')
const BasePage = require('../dotcom_base_page.js')

class ESPolaroidsPage extends BasePage {
    async titleContent() { return await contentful.getEntryText('4o65e2qSRuNvCGOhdLtH1O') }
    async bodyContent() { return await contentful.getEntryText('74BlPpERRv3CFp4XejXklc') }

    get polaroidSection() { return $('[data-testid="EmployeeStoriesPolaroidCollage_section"]') }
    get title() { return $$('[data-testid="hero-section-title"]') }

    async isDisplayed() {
        await this.polaroidSection.waitForExist()
        await this.polaroidSection.waitForDisplayed()
    }

    async validateContent() {
        await this.title[0].validateText(await this.titleContent())
        await this.title[1].validateText(await this.bodyContent())
    }
}

module.exports = ESPolaroidsPage