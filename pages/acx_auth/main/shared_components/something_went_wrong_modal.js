/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/

class SomethingWentWrongModalModal {

    //Modal
    get titleElement() { return $('span[class*="SigninError_heading"]') }
    get contentElement() { return $('div[class*="SigninError_body"]') }
    get continueBtn() { return $('*[type=submit]') }
    get continueBtnSpan() { return $('*[type=submit] > span') }
    
    get modalTitleText() { return 'Something went wrong' }
    get modalContentText() { return 'There was an error, return to Sign in to try again.' }
    get modalButtonText() { return 'Back to Sign in' }

    //Methods
    async isDisplayed(){
        await this.titleElement.waitForExist()
        await this.continueBtn.waitForExist()
        await this.titleElement.waitForDisplayed()
        await this.continueBtn.waitForDisplayed()
        await browser.waitUntil(async () => {
            return (await this.titleElement.getText() == this.modalTitleText)
        })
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

module.exports = SomethingWentWrongModalModal