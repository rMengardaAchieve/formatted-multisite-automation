/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const BasePage = require('../dotcom_base_page.js')
const HomePage = require('../home/home_page.js')
const { cleanExperimentalUrl } = require('../../../utils/utils.js')
const cssData = require('../../../data/dotcom/css_data.js')

class SharedErrorPage extends BasePage {
    get componentName() { return 'SharedErrorPage' }

    get errorTitle() { return $('[data-testid="500-error-title-text"]') }
    get errorSubtitle() { return $('[data-testid="500-error-subtitle-text"]') }
    get returnHomeButton() { return $('[data-testid="500-error-return-home-button"]') }

    //CSS Style
    get titleDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.display.xlargeMd) }
    get textDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.largeBold) }
    get ctaBtnCss() { return Object.assign({ color: cssData.colors.mainBlue }, cssData.globalTypo.body.largeBold) }

    async validateErrorPage() {
        await browser.waitForPageToLoad()

        await this.errorTitle.validateText(this.errorTitleText)
        await this.errorSubtitle.validateText(this.errorSubtitleText)
        await this.returnHomeButton.validateText(this.returnHomeButtonText)
    }

    async validateReturnToHome() {
        await this.returnHomeButton.waitForDisplayed()
        await this.returnHomeButton.click()
        return new HomePage()
    }

    async validateErrorPageCssStyle() {
        await browser.addStep('Validating Title font', await this.getFontStyle(await this.errorTitle) == JSON.stringify(this.titleDesktopCss))
        await browser.addStep('Validating Text font', await this.getFontStyle(await this.errorSubtitle) == JSON.stringify(this.textDesktopCss))
        await browser.addStep('Validating CTA CSS', await this.getFontStyle(await this.returnHomeButton) == JSON.stringify(this.ctaBtnCss))
    }

    async validatePageStructure(isSanityTest = false) {
        if (!isSanityTest) {
            await this.verifyMetaCanonical(cleanExperimentalUrl(await browser.getUrl()))
            await this.verifyMetaTitle(this.pageInfo.title)
            await this.verifyUniqueH1Tag()
        }

        await this.footerComponent.validateFooterContent()
    }
}

module.exports = SharedErrorPage