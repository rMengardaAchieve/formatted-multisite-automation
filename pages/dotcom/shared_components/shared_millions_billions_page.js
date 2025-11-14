/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')

class SharedMillionsBillions extends BasePage {
    get componentName() { return 'SharedMillionsBillions' }

    get title() { return $('((//div[@data-testid="mediabox-title"])/parent::div)/parent::section//*[@data-testid="title-divider-title"]') } //Required testId to improve this
    get subtitle() { return $('((//div[@data-testid="mediabox-title"])/parent::div)/parent::section//*[@data-testid="title-divider-subtitle"]') } //Required testId to improve this

    get blueBoxesContainers() { return $$('div[data-testid*="media-box-text"]') }
    get debtResolvedContainer() { return $('[data-testid="media-box-text-item-0"]') }
    get debtResolvedBigText() { return $('[data-testid="media-box-text-item-0"] p:nth-of-type(1)') }
    get debtResolvedText() { return $('[data-testid="media-box-text-item-0"] p:nth-of-type(2)') }

    get issuedLoansContainer() { return $('[data-testid="media-box-text-item-1"]') }
    get issuedLoansBigText() { return $('[data-testid="media-box-text-item-1"] p:nth-of-type(1)') }
    get issuedLoansText() { return $('[data-testid="media-box-text-item-1"] p:nth-of-type(2)') }

    get helpedPeopleContainer() { return $('[data-testid="media-box-text-item-2"]') }
    get helpedPeopleBigText() { return $('[data-testid="media-box-text-item-2"] p:nth-of-type(1)') }
    get helpedPeopleText() { return $('[data-testid="media-box-text-item-2"] p:nth-of-type(2)') }

    //CSS Style
    get sectionBgCss() { return { 'background-color': cssData.colors.mainBlue } }
    get titleDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.xlargeMd) }
    get textDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.body.largeRg) }
    get titleMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.display.largeMd) }
    get textMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.body.smallRg) }

    //Method
    async validateTitle() {
        await this.title.waitForDisplayed()
        await this.title.validateText(await this.getTitleContent())
    }

    async validateCards() {
        let sectionContent = await this.getSectionContent()
        await (await this.title).scrollIntoView()
        await browser.addStep(`Validating millionBillion cards length is equal to ${Object.keys(sectionContent).length}`, (Object.keys(sectionContent).length === await (await this.blueBoxesContainers).length))

        for (const [index] of (await this.blueBoxesContainers).entries()) {
            await (await sectionContent[index].elemTitle).scrollIntoView()
            await (await sectionContent[index].elemTitle).validateText((sectionContent[index].title).toString().trim())
            await (await sectionContent[index].elemText).validateText((sectionContent[index].text).toString().trim())
        }
    }

    async validateContent() {
        await this.title.waitForDisplayed()
        await this.validateTitle()
        await this.validateCards()
    }

    async validateSectionStyle() {
        let sectionContent = await this.getSectionContent()

        await this.title.waitForDisplayed()
        await this.scrollThroughPageToGetElementsLoaded()
        await browser.addStep(`Validating millionBillion cards length is equal to ${Object.keys(sectionContent).length}`, (Object.keys(sectionContent).length === await (await this.blueBoxesContainers).length))

        for (const [index, elem] of (await this.blueBoxesContainers).entries()) {
            await browser.addStep('Validating section background', await this.getBackgroundStyle(await elem) == JSON.stringify(this.sectionBgCss))
            await elem.scrollIntoView()

            if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
                //Desktop
                await browser.addStep('Validating title(Desktop) CSS', await this.getFontStyle(await (sectionContent[index]).elemTitle) == JSON.stringify(this.titleDesktopCss))
                await browser.addStep('Validating text(Desktop) CSS', await this.getFontStyle(await (sectionContent[index]).elemText) == JSON.stringify(this.textDesktopCss))
            } else {
                //Mobile
                await browser.addStep('Validating title(Mobile) CSS', await this.getFontStyle(await (sectionContent[index]).elemTitle) == JSON.stringify(this.titleMobileCss))
                await browser.addStep('Validating text(Mobile) CSS', await this.getFontStyle(await (sectionContent[index]).elemText) == JSON.stringify(this.textMobileCss))
            }
        }
    }
}

module.exports = SharedMillionsBillions