/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const MXPLoanOffersPage = require('./loan_offers_page/mxp_loan_offers_page')
const AcxMxpBasePage = require('../mxp_overview_base_page')

class MXPFindPersonalizedPage extends AcxMxpBasePage {

    constructor(email) {
        super(email)
        this.email = email
    }

    get pagePath() { return `${super.pagePath}/find-personalized-offers` } //TODO: Disclosures is a page component that has 3 different routes (like articles)
    get pageInfo() {
        return {
            title: 'Loan Offers' + this.titleSuffix
        }
    }

    //Locators
    get title() { return $('div[class*=FindPersonalizedOffers_grid-item-title] >span') }
    get subtitle() { return $('div[class*=FindPersonalizedOffers_grid-item-subtitle] >span') }

    getAmountValueLocator() { return '//div[contains(@class,"Slider_slider-item")]/span[1]' }
    getSliderLocator() { return '//span[contains(@class,"MuiSlider-thumb")]' }
    //Want to borrow
    getWantBorrowContainerLocator() { return `//div[contains(@class,'FindPersonalizedOffers_grid') and contains(.,'${this.wantBorrowText}')]` }
    get wantBorrowAmount() { return $(`${this.getWantBorrowContainerLocator()}${this.getAmountValueLocator()}`) }
    get wantBorrowSlider() { return $(`${this.getWantBorrowContainerLocator()}${this.getSliderLocator()}`) }
    //Annual income
    getAnnualIncomeContainerLocator() { return `//div[contains(@class,'FindPersonalizedOffers_grid') and contains(.,'${this.annualIncomeText}')]` }
    get annualIncomeAmount() { return $(`${this.getAnnualIncomeContainerLocator()}${this.getAmountValueLocator()}`) }
    get annualIncomeSlider() { return $(`${this.getAnnualIncomeContainerLocator()}${this.getSliderLocator()}`) }

    get continueBtn() { return $('div[class*=FindPersonalizedOffers_grid-item-row] button') }
    //Content
    get wantBorrowText() { return 'How much do you want to borrow?' }
    get annualIncomeText() { return 'Choose your annual income' }

    // Methods
    async isDisplayed() {
        await this.title.isDisplayed({ timeout: 15000 })
        await this.subtitle.isDisplayed()
    }

    async fillForm(loanAmount, annualIncome) {
        await this.isDisplayed()
        await this.setGenericSliderAmount(loanAmount, this.wantBorrowSlider, this.wantBorrowAmount)
        await this.setGenericSliderAmount(annualIncome, this.annualIncomeSlider, this.annualIncomeAmount)
    }

    async fillFormAndContinue(loanAmount, annualIncome) {
        await this.fillForm(loanAmount, annualIncome)
        await this.continueBtn.click()
        return new MXPLoanOffersPage(this.email)
    }

}

module.exports = MXPFindPersonalizedPage