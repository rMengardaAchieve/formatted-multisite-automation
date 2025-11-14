/**
 * @author drodriguezFDR
 * @date 10-03-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')

class SharedLegalPage extends BasePage {
    get componentName() { return 'SharedLegalPage' }

    get title() { return $('//h1') }
    get errorTitle() { return $('[data-testid="500-error-title-text"]') }
    get errorSubtitle() { return $('[data-testid="500-error-subtitle-text"]') }
    get returnHomeButton() { return $('[data-testid="500-error-return-home-button"]') }
    get returnHomeButtonTextElem() { return $('[data-testid="500-error-return-home-button"] > span') }

    //Elements
    get legalLinksInNav() { return $$('//a[contains(@data-testid,"policies-vertical-nav")]') }
    get legalHeaders() { return $$('//h2[contains(@data-testid,"Heading2-")]') }
    get legalTexts() { return $$('//div[contains(@data-testid,"subsection-container")]/p') }
    get legalLinksInText() { return $$('//div[contains(@data-testid,"subsection-container")]/p/a') }

    //Tables
    get legalTableHeads() { return $$('//table/tbody/tr/td/p/strong') }
    get legalTableRows() { return $$('//table/tbody/tr/td/p') }

    //CSS Style
    get titleCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.xlargeMd) }
    get titleMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.largeMd) }
    get legalTitleDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.largeBold) }
    get legalTitleMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.mediumMd) }

    get navigationAnchorCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumBold) }
    get navigationAnchorSelectedCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.heading.mediumBold) }
    get navigationAnchorCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.smallRg) }
    get navigationAnchorSelectedCssMobile() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.heading.smallRg) }

    get legalTextCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }
    get legalLinkCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.smallRg) }
    get legalTextCssMobile() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }
    get legalLinkCssMobile() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.mediumRg) }

    get legalTableHeadCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallBold) }
    get legalTableRowCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    //METHODS
    async isDisplayed() {
        await this.legalTexts[0].waitForExist()
        await this.legalTexts[0].waitForDisplayed()
    }

    async validateCssStyle() {
        //Validating title
        const expCss = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1024 ? this.titleCss : this.titleMobileCss
        await browser.addStep('Validating Title CSS', await this.getFontStyle(await this.title) == JSON.stringify(expCss))

        await this.validateNavigationAndTitlesCSS()
        await this.validateTextsAndLinksCSS()
    }

    async verifySelectedAnchorAndViewport(menu) {
        await browser.addStep(`Checking url ${await browser.getUrl()} contains '${menu.anchor}' anchor`, (await browser.getUrl()).includes(menu.anchor))
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width900) {
            //Behavior only for width-resolutions >= 900
            await browser.addStep('Validating selected option is displayed in viewport', await menu.sectionElem.isDisplayedInViewport())
        }
        await browser.addStep('Validating title of the selected anchor is displayed in viewport', await menu.sectionElem.isDisplayedInViewport())
    }

    async verifyMenuStatusBySelectedOption(selectedItem) {
        //Verifying selected anchor and menu status
        for (const [i, elem2] of (await this.legalLinks).entries()) {
            const attr = selectedItem === i ? 'true' : 'false'
            await elem2.validateAttribute('data-active', attr)
        }
    }

    async verifyNavigationMenu() {
        await expect(Object.keys(this.legalMenu).length).toEqual(await this.legalList.length)

        for (const [index, elem] of (await this.legalList).entries()) {
            let menuData = this.legalMenu[Object.keys(this.legalMenu)[index]]
            await (await this.title).scrollIntoView()
            await elem.click()
            await (await menuData.sectionElem).waitForDisplayed()
            await this.verifySelectedAnchorAndViewport(menuData)
            if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
                await this.verifyMenuStatusBySelectedOption(index)
            } else {
                await this.verifyMenuStatusBySelectedOption(0) //Only first anchor will be selected for mobile
            }
        }
    }

    async validateTextsAndLinksCSS() {
        this.logger.log('Validating Legal Texts CSS')
        await this.validateFontStyles(this.legalTexts, this.legalTextCss)
        this.logger.log('Validating Legal Links In Texts CSS')
        await this.validateFontStyles(this.legalLinksInText, this.legalLinkCss)
    }

    async validateTableCSS() {
        this.logger.log('Validating Table Heads CSS')
        await this.validateFontStyles(this.legalTableHeads, this.legalTableHeadCss)
        this.logger.log('Validating Table Rows CSS')
        await this.validateFontStyles(this.legalTableRows, this.legalTableRowCss)
    }

    async validateNavigationAndTitlesCSS() {
        //Navigation links assertions
        for (const element of await this.legalLinksInNav) {
            if (await element.getAttribute('data-active') === 'true') {
                let comp = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1024 ? JSON.stringify(this.navigationAnchorSelectedCss) : JSON.stringify(this.navigationAnchorSelectedCssMobile)
                await browser.addStep('Validating Active Anchor Links CSS', await this.getFontStyle(element) == comp)
            } else {
                const comp = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1024 ? JSON.stringify(this.navigationAnchorCss) : JSON.stringify(this.navigationAnchorCssMobile)
                await browser.addStep('Validating Non-ActiveAnchor Links CSS', await this.getFontStyle(element) == comp)
            }
        }

        //Header links assertions
        this.logger.log('Validating Legal Headers')
        const comp = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1024 ? (this.legalTitleDesktopCss) : (this.legalTitleMobileCss)
        await this.validateFontStyles(this.legalHeaders, comp)
    }

    async validateFontStyles(elems, css) {
        for (const elem of await elems) {
            await browser.addStep(`Validating ${elem.selector} with ${JSON.stringify(css)}`, await this.getFontStyle(elem) == JSON.stringify(css))
        }
    }

    async validatePageHasContent() {
        this.logger.log('Verifying Page Has Some Text Content')
        await expect(this.legalTexts).toBeElementsArrayOfSize({ gte: 1 })
    }
}

module.exports = SharedLegalPage