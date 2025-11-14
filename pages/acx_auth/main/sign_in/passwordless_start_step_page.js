/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/

const AcxAuthBasePage = require('../../acx_auth_base_page')
const SignInPage = require('../../main/sign_in/sign_in_page')

class PasswordlessStartPage extends AcxAuthBasePage{
    get pagePath() { return '/signin/password-start' }

    async isErrorModalDisplayed(){
        await this.somethingWentWrongModal.isDisplayed()
    }

    async verifyErrorContent(){
        await this.somethingWentWrongModal.verifyContent()
    }

    async verifyErrorBackBtn(){
        await this.somethingWentWrongModal.goToSignIn()
        return new SignInPage
    }
}

module.exports = PasswordlessStartPage