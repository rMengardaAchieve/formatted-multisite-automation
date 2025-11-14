/**
 * @author drodriguez
 * @date 10-30-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DotcomBasePage = require('../../../../dotcom_base_page')
const LXEstimatedDebtPage = require('../../../../../external_sites/lx/lx_estimated_debt_page')
const { BRAND_FDR } = require('../../../../../../data/constants/brand')

class FdrContactHeroComponent extends DotcomBasePage {

    get section() { return $('(//section[@data-testid="hero-brand-section"])[1]') }
    get heroHeader() { return this.section.$('//h1') }
    get heroContentParagraph1() { return this.section.$('//p[contains(@class,"typography-default")][1]') }
    get heroContentParagraph2() { return this.section.$('//p[contains(@class,"typography-default")][2]') }
    get heroPrimaryButton() { return this.section.$('[data-testid="hero-brand-primary-button"]') }
    get heroSecondaryButton() { return this.section.$('[data-testid="hero-brand-secondary-button"]') }

    get trustpilotLinkElem() { return $('((//section[@data-testid="hero-brand-section"])[1])//a') }

    get trustpilotLink() { return 'https://www.trustpilot.com/review/freedomdebtrelief.com' }

    //Methods
    async componentIsDisplayed() {
        await this.section.waitForExist()
        await this.section.waitForDisplayed()

        await (await this.section).scrollIntoView({ block: 'center' })
    }

    async validateContent() {
        logger.log('Validating content on Hero Brand Section')
        await this.componentIsDisplayed()

        const expectedContent = await this.getContentText()

        // Verify header and content text
        await this.heroHeader.validateText(await this.getHeaderText())
        await this.heroContentParagraph1.validateText(expectedContent[0])
        await this.heroContentParagraph2.validateText(expectedContent[1])

        // Verify buttons text
        await this.heroPrimaryButton.validateText((await this.getPrimaryButton()).text)
        await this.heroSecondaryButton.validateText((await this.getSecondaryButton()).text)

        // Trustpilot link
        await this.trustpilotLinkElem.validateHref(this.trustpilotLink)
    }

    async validateCTA() {
        logger.log('Validating CTA on Hero Brand Section')

        await browser.waitForPageToLoad()
        await this.componentIsDisplayed()
        const lxEstimatedDebt = new LXEstimatedDebtPage({ brand: BRAND_FDR })

        await this.validateCtaButtonAndGoBack(
            await this.heroPrimaryButton,
            lxEstimatedDebt.getPageUrl(),
            false
        )
    }
}

module.exports = FdrContactHeroComponent