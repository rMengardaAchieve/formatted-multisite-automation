/**
 * @author drodriguezFDR
 * @date 07-27-2023
*/

class SignInErrorModal {

    //Modal
    get titleElement() { return $('div[class*="DynamicErrorResetModal_heading"]') }
    get contentElement() { return $('div[class*="DynamicErrorResetModal_content"]') }
    get continueBtn() { return $('*[type=submit]') }
    get continueBtnSpan() { return $('*[type=submit] > span') }
    
    get modalTitleText() { return 'Sign in Error' }
    get modalContentText() { return 'An unexpected error occurred. Please try again.' }
    get modalButtonText() { return 'Back to Sign in' }

    //Methods
    async isDisplayed(){
        await this.titleElement.waitForExist()
        await this.continueBtn.waitForExist()
        await this.titleElement.waitForDisplayed()
        await this.continueBtn.waitForDisplayed()
    }

    async verifyContent() {
        await this.isDisplayed()
        await this.titleElement.validateText(this.modalTitleText)
        await this.contentElement.validateText(this.modalContentText)
        await this.continueBtnSpan.validateText(this.modalButtonText)
    }

    async goToSignIn() {
        await this.isDisplayed()
        await this.continueBtn.click()
    }

}

module.exports = SignInErrorModal