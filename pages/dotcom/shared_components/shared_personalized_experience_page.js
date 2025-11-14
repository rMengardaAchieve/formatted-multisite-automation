/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const cssPreset = require('../../../data/dotcom/css_preset_data.js')

class SharedPersonalizedExperience extends BasePage {
    get componentName() { return 'SharedPersonalizedExperience-ValueProps' }

    getDefaultSectionIndex() { return 1 }
    get title1() { return $(this.getCardSection() + '//*[contains(@data-testid,"title-divider-title")][1]') }
    get title2() { return $(this.getCardSection() + '//*[contains(@data-testid,"title-divider-title")][2]') } //Only for section with second title
    get cardsContainer() { return $$(`(//div[contains(@data-testid,"value-prop-grid-card-container")])[${this.getDefaultSectionIndex()}]//div[contains(@data-testid,'value-prop-grid')]`) }

    //Sections
    getCardSection() { return `(//section[contains(@data-testid,'ValueProps_section')])[${this.getDefaultSectionIndex()}]` }
    getCard() { return '//*[contains(@data-testid,"value-prop-grid-card-item")]' }
    //Locators
    async getEyebrow() { return $(this.getCardSection() + '//*[contains(@data-testid,"title-divider-eyebrow")]') }
    async getCardTitles() { return $$(this.getCardSection() + this.getCard() + '//*[contains(@data-testid,"card-title")][not(self::sup)]') }
    async getCardTexts() { return $$(this.getCardSection() + this.getCard() + '//p[contains(@data-testid,"card-subtitle")]') }
    async getCardIcons() { return $$(this.getCardSection() + this.getCard() + '//*[contains(@data-testid,"sunbeam-card-media"] img)]') }

    async getStartedBtn() { return $(this.getCardSection() + '//button[contains(@data-testid,"value-prop-button")]/parent::a') }
    get getStartedBtnHref() { return '/get-started?brand=achieve&section=achieve_web' }

    //Default CSS Style
    get sectionBgCss() { return { 'background-color': cssData.colors.highlighBlue } }
    get titleDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.medium.displayM30Bold) }
    get titleMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.small.displayS30Bold) }
    get ctaBtnCss() { return cssPreset.buttons.blueBgWhiteColor }

    //Method
    async isComponentDisplayed() {
        await browser.waitForPageToLoad()
        await this.title1.waitForDisplayed()
    }

    async validateCards() {
        let cardTitles = await this.getCardTitles()
        let cardTexts = await this.getCardTexts()
        let sectionContent = await this.getSectionContent()
        await browser.addStep(`Validating section cards length is equal to ${sectionContent.length}`, sectionContent.length === await this.cardsContainer.length)
        for (const [index] of (await this.cardsContainer).entries()) {
            await cardTitles[index].validateText(sectionContent[index].cardTitle)
            await cardTexts[index].validateText(sectionContent[index].cardText.replace('\u2028', ''))
        }

        if (await (await this.getStartedBtn()).isExisting()) {
            await (await this.getStartedBtn()).validateText(await (await this.getValuePropsButtonContent()).text)
        }
    }

    async validateTitle() {
        await this.title1.scrollIntoView({ block: 'center' })
        await this.title1.validateText(await this.getTitleContent1())
        let eyebrow = await this.getEyebrow()
        if (await eyebrow.isExisting()) {
            await eyebrow.validateText(await this.getEyebrowContent())
        }
    }

    async validateContent() {
        await this.title1.waitForDisplayed()
        await this.validateTitle()
        await this.validateCards()
    }

    async validateCTA() {
        await this.isComponentDisplayed()
        const cardSection = await $(this.getCardSection())
        await cardSection.scrollIntoView()

        const button = await this.getStartedBtn()
        await button.scrollIntoView({ block: 'center' })
        await this.validateCtaButtonAndGoBack(button, this.getStartedBtnHref)
        await this.isComponentDisplayed()
    }
}

module.exports = SharedPersonalizedExperience
