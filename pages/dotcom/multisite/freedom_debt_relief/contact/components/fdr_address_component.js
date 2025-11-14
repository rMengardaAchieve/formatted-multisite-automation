/**
 * @author drodriguez
 * @date 10-30-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveBasePage = require('../../../../../achieve_base_page')

class FDRAddressComponent extends AchieveBasePage {

    get section() { return $('//section[contains (@class, "AddressSection_section")][1]') }

    get title() { return this.section.$('[data-testid="title-text"]') }
    get office() { return this.section.$('[data-testid="subtitle-text"]') }
    get address() { return this.section.$('[data-testid="address-text"]') }
    get ctaButton() { return $('a[data-testid="address-text"]') }

    //Methods
    async componentIsDisplayed() {
        await this.section.waitForExist()
        await this.section.waitForDisplayed()

        await (await this.section).scrollIntoView({ block: 'center' })
    }

    async validateContent() {
        logger.log('Validating content on Address Section')
        await this.componentIsDisplayed()
        const addressCopy = await this.getAddressText()

        await this.title.validateText(await this.getTitleText())
        await this.office.validateText(await this.getOfficeText())
        await this.address.validateText(addressCopy[0])
        await this.ctaButton.validateText(addressCopy[1].text)
    }

    async validateCTA() {
        logger.log('Validating CTA on Address Section')
        await this.componentIsDisplayed()

        // Clicking on CTA
        const addressData = await this.getAddressText()
        // Verifying anchor
        await this.ctaButton.validateAttribute('href', addressData[1].href)
        await this.ctaButton.click()
        await super.waitForBrowserTabs(2)
        await super.goToBrowserTab(1)

        const expectedUrl = new URL(addressData[1].href)
        await browser.addStep(`Verifying new tab url contains ${addressData[1].href}`, (await browser.getUrl()).includes(expectedUrl.hostname))
        await browser.closeWindow()
        await super.goToBrowserTab(0)
        logger.log('Closed new tab')
    }

}

module.exports = FDRAddressComponent