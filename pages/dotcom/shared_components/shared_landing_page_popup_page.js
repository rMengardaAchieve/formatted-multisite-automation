/**
* @author rmengarda
* @date 05-19-2025
*/

const { HALF_SEC } = require('../../../data/constants/time.js')
const BasePage = require('../dotcom_base_page.js')

class LandingPagePopup extends BasePage {
    get componentName() { return 'SharedLandingPagePopup' }

    //TODO: improve locators ACX-5191
    get popupTitle() { return $('//*[@role="dialog"]//h2//h1') }
    get popupSubtitle() { return $('//*[@role="dialog"]//div[contains(@class, "MuiDialogContent-root")]//h1') }
    get popupButton() { return $('//*[@role="dialog"]//div[contains(@class, "MuiDialogContent-root")]//button') }
    get popupLink() { return $('//*[@role="dialog"]//div[contains(@class, "MuiDialogContent-root")]//button//a') }
    get popupButtonContent() { return $('//*[@role="dialog"]//div[contains(@class, "MuiDialogContent-root")]//button//a//p') }

    /**
     * Will check hero section is visible as expected
     */
    async isPopupDisplayed() {
        return await this.popupTitle.isDisplayed()
    }

    async validateContent() {
        await this.isPopupDisplayed()
        await this.popupTitle.validateText(await this.getPopupTitleContent())
        await this.popupSubtitle.validateText(await this.getPopupSubtitleContent())
        await this.popupButtonContent.validateText((await this.getPopupButtonContent()).text)
    }

    async validateCTA() {
        await this.validateCtaButtonAndGoBack(await this.popupButton, await this.popupLink.getAttribute('href'))
    }

    async showPopup() {
        let attempt = 0
        do {
            //scroll down then back up to trigger the modal
            /* eslint-env browser */
            await browser.execute(() => {
                window.scrollTo(0, document.body.scrollHeight)
                window.scrollTo(0, 0)
            })
            await browser.pause(HALF_SEC)
        } while (!await this.isPopupDisplayed() && attempt < 10)
    }
}

module.exports = LandingPagePopup