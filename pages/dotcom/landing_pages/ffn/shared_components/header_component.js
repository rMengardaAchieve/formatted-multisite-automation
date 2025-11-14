/**
 * @author drodriguezFDR
 * @date 06-02-2025
*/

class FFNLandingArticleHeaderComponentPage {

    //Header locators
    get logo() { return $('[class="Header_logo]') }
    get phone() { return $('[data-testid=mobile-phone-number-link]') }

    get phoneText() { return '(800) 487-5303' }

    //Texts and Labels

    //Methods
    async isDisplayed() {
        await this.logo.selector.waitForDisplayed()
        await this.phone.waitForDisplayed()
    }

    async verifyHeaderContent() {
        await this.isDisplayed()
        await this.phone.validateText(this.phoneText)
    }
}

module.exports = FFNLandingArticleHeaderComponentPage