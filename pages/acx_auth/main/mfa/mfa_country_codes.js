/**
 * @author drodriguezFDR
 * @date 01-13-2023
*/

const BasePage = require('../../acx_auth_base_page.js')

class MfaCountryCodes extends BasePage {

    constructor() {
        super()
    }

    //Input elements
    get usCountryCodeBtn() { return $('//button[contains(.,"United States (+1)")]') }
    get goBack() { return $('button[value="back-action"]') }

    //Methods
    async isDisplayed(){
        await this.usCountryCodeBtn.waitForExist()
        await this.usCountryCodeBtn.waitForDisplayed()
    }

    async selectUsCountry(){
        await this.isDisplayed()
        await this.usCountryCodeBtn.click()
    }
}

module.exports = MfaCountryCodes