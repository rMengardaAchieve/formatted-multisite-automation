/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

class MXPError500Modal {

    // Selectors
    get modalTitle() { return $('div[role=dialog] h2 > span') }
    get modalText() { return $('div[role=dialog] > div > p span') }
    get modalCloseBtn() { return $('[aria-label=close]') }
    get modalCTA() { return $('div[role=dialog] button[class*=containedPrimary]') }

    // Text
    get errorModalContentForCreateProfile() {
        return {
            title: 'Sorry! We\'re experiencing some technical difficulties and we\'ll get things fixed right away.',
            text: 'You can go back and try again or try again at a later time.',
            btnText: 'Go back'
        }
    }

    get errorModalContentForVerifyAndConfirmProfile() {
        return {
            title: 'Sorry! We\'re experiencing a network error.',
            text: 'You can go back and try again or try again at a later time.',
            btnText: 'Go back'
        }
    }

    async isDisplayed(isTimeout = false) {
        let timeOut = isTimeout ? 90000 : 20000
        await this.modalTitle.waitForDisplayed({ timeout: timeOut })
        await this.modalText.waitForDisplayed({ timeout: timeOut })
    }

    async isNotDisplayed() {
        await this.modalTitle.waitForDisplayed({ reverse: true })
        await this.modalText.waitForDisplayed({ reverse: true })
    }

    async validateGenericContent(content, isTimeout = false) {
        await this.isDisplayed(isTimeout)
        await this.modalTitle.validateText(content.title)
        await this.modalText.validateText(content.text)
        await this.modalCTA.validateText(content.btnText)
    }

    async validateModalContentForCreateProfile(isTimeout = false) {
        await this.validateGenericContent(this.errorModalContentForCreateProfile, isTimeout)
    }

    async validateModalContentForVerifyConfirmProfile() {
        await this.validateGenericContent(this.errorModalContentForVerifyAndConfirmProfile)
    }

    async validateCloseCta() {
        await this.isDisplayed()
        await this.modalCloseBtn.click()
        await this.isNotDisplayed()
    }

    async validateGoBack() {
        await this.isDisplayed()
        await this.modalCTA.click()
        await this.isNotDisplayed()
    }
}

module.exports = MXPError500Modal