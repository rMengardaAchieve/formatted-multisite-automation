/**
 * @author drodriguezFDR
 * @date 09-07-2022
*/

const BasePage = require('../../dotcom_base_page.js')
const CloserStatement = require('./section_closer_statement_page')
const cssData = require('../../../../data/dotcom/css_data.js')
class PressKit extends BasePage {
    constructor() {
        super()
        this.closerStatementSection = new CloserStatement()
    }

    get pagePath() { return '/about-achieve/press/press-kit' }
    get pageInfo() {
        return {
            title: 'Media Kit' + this.titleSuffix
        }
    }

    get pageTitle() { return $('h1') }
    get pageDescription() { return $('[data-testid="description-info"]') }
    get downloadCardsContainers() { return $$('div.CardPressSection_description-box__pMtdd') }
    get downloadCardTitles() { return $$('div.CardPressSection_description-box__pMtdd p.MuiTypography-displayS10') }
    get downloadCardDescriptions() { return $$('div.MuiBox-root p.CardPressSection_description-text__DtnQL') }
    get mediaKitDownloadButtons() { return $$('div.PressKitDownload_container-body__bufQ3 button') }
    get mediaKitDownloadText() { return $$('button span.MuiTypography-displayS11CTA') }

    // Text
    get mediaKitTitle() { return 'Media Kit' }
    get mediaKitDescription() { return 'Get to know Achieve with our brand style guide, videos, and everything else you need to share our story.' }
    get mediaKitDownloadCardsContent() {
        return [
            {
                title: 'Logos',
                description: 'Looking for our logos? Get the versions you need here.',
            },
            {
                title: 'Executive Headshots',
                description: 'Access headshots of leaders across the organization and our executives.',
            },
            {
                title: 'Style guide',
                description: 'View our guidelines on how to use the Achieve brand.',
            },
            {
                title: 'Company fact sheet',
                description: 'Learn more about our history, impact, and key milestones.',
            },
            {
                title: 'B-roll video',
                description: 'Experience our brand through authentic videography.',
            }
        ]
    }

    //CSS Style
    get pageTitleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.largeMd) }
    get pageTextCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.largeRg) }
    get downloadCardsTitleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.smallMd) }
    get downloadCardTextCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }
    get downloadButtonTextCss() { return Object.assign({ color: cssData.colors.ctaTextWhite }, cssData.globalTypo.body.largeBold) }

    //Methods
    async validateStaticContent() {
        const sections = [
            this.closerStatementSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
        await this.validateMediaKitContent()
    }

    async validateCssStyle() {
        const sections = [
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }

        await browser.addStep('Validating title CSS', await this.getFontStyle(await this.pageTitle) == JSON.stringify(this.pageTitleCss))
        await browser.addStep('Validating page description CSS', await this.getFontStyle(await this.pageDescription) == JSON.stringify(this.pageTextCss))

        await this.validateFontStyles(this.downloadCardTitles, this.downloadCardsTitleCss)
        await this.validateFontStyles(this.downloadCardDescriptions, this.downloadCardTextCss)
        await this.validateFontStyles(this.mediaKitDownloadText, this.downloadButtonTextCss)
    }

    async validatePageCTA() {
        const sections = [
            this.headerComponent
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }

        for (const elem of await this.mediaKitDownloadButtons) {
            await elem.scrollIntoView()
            expect(await elem.isClickable())
        }
    }

    async validateFontStyles(elems, css) {
        for (const elem of await elems) {
            await browser.addStep(`Validating ${elem.selector} with ${JSON.stringify(css)}`, await this.getFontStyle(elem) == JSON.stringify(css))
        }
    }

    async validateMediaKitContent() {
        await this.pageTitle.waitForDisplayed()
        await this.pageTitle.validateText(this.mediaKitTitle)
        await this.pageDescription.validateText(this.mediaKitDescription)

        for (let i = 0; i < await this.downloadCardTitles.length; i++) {
            await this.downloadCardTitles[i].validateText(this.mediaKitDownloadCardsContent[i].title)
            await this.downloadCardDescriptions[i].validateText(this.mediaKitDownloadCardsContent[i].description)
        }
    }
}

module.exports = PressKit