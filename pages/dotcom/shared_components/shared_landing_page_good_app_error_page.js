/**
* @author rmengarda
* @date 06-03-2025
*/

const BasePage = require('../dotcom_base_page.js')

class SharedLandingPageGoodAppErrorPage extends BasePage {

    get title() { return $('section h2') }
    get subtitle() { return $('section p') }
    get errorDescription() { return $('//p[contains(@class, "headingMd")]') }
    get errorDetails() { return $('//div[contains(@class, "bg-gray-100")]/following-sibling::p[contains(@class, "bodyMd")]') }

    //Method
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(await this.getTitleContent())
        await this.subtitle.validateText(await this.getSubtitleContent())

        const errorCode = new URL(await browser.getUrl()).searchParams.get('code')

        const error = await (await this.getErrorListContent()).find((e => e.code === errorCode))

        await this.errorDescription.validateText(error.description)
        await this.errorDetails.validateText('Code: ' + error.code)
        await this.errorDetails.validateText('ExceptionClass: ' + error.exceptionClass)
    }
}

module.exports = SharedLandingPageGoodAppErrorPage