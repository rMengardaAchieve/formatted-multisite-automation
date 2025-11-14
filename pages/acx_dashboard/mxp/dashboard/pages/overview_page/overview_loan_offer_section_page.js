/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const AcxMxpBasePage = require('../../mxp_overview_base_page')
const MXPLoanOffersPage = require('../loan_offers_page/mxp_loan_offers_page')
const MXPFindPersonalizedPage = require('../mxp_find_personalized_page')

class LoanOfferSectionPage extends AcxMxpBasePage {

    constructor(email) {
        super()
        this.email = email
    }

    // Selectors
    get loanOfferContainer() { return $('[class*=LoanOfferCard_card]') }

    get loanOfferTitle() { return $('[class*=LoanOfferCard_card] [class*=header-row] > div > span:nth-child(1)') }
    get loanOfferText() { return $('[class*=LoanOfferCard_card] [class*=header-row] > div > span:nth-child(2)') }
    get loanOfferBtn() { return $('[class*=LoanOfferCard_card] button') }

    // Text
    //Check out loan state
    get loanCardStates() {
        return {
            checkout: {
                title: 'Check out loan options through Achieve',
                text: 'We have both personal and home equity loan options available. Explore how much you could save with Achieve.',
                ctaText: 'Check loan paydown options'
            },
            compare: {
                title: 'Good news! You have Achieve loan options',
                text: 'Review your loan options and compare how much you could save with Achieve.',
                ctaText: 'Compare your loan paydown options'
            },
            expired: {
                title: 'Let\'s refresh your loan options!',
                text: 'Our solutions may help reduce your monthly payments, payoff debts faster and lower your total debt.',
                ctaText: 'Check loan paydown options'
            }
        }
    }

    async isDisplayed() {
        await this.loanOfferContainer.waitForExist({ timeout: 60000 })
        await this.loanOfferContainer.waitForDisplayed({ timeout: 60000 })
    }

    async isNotDisplayed() {
        await this.loanOfferContainer.waitForDisplayed({ reverse: true })
    }

    async validateGenericContent(expectedContent) {
        await this.loanOfferTitle.validateText(expectedContent.title)
        await this.loanOfferText.validateText(expectedContent.text)
        await this.loanOfferBtn.validateText(expectedContent.ctaText)
    }

    async verifyLoanOffersCardInCheckoutState() {
        await this.isDisplayed()
        await this.validateGenericContent(this.loanCardStates.checkout)
        await this.loanOfferBtn.click()
        return new MXPFindPersonalizedPage(this.email)
    }

    async verifyLoanOffersCardInCompareState() {
        await this.isDisplayed()
        await this.validateGenericContent(this.loanCardStates.compare)
        await this.loanOfferBtn.click()
        return new MXPLoanOffersPage(this.email)
    }

    async verifyLoanOffersCardInExpiredState() {
        await this.isDisplayed()
        await this.validateGenericContent(this.loanCardStates.expired)
        await this.loanOfferBtn.click()
        return new MXPFindPersonalizedPage(this.email)
    }

    async verifyLoanOffersCardInRejectedState() {
        await this.isNotDisplayed()
    }

    async goToFindPersonalizedPage() {
        await this.isDisplayed()
        await this.loanOfferBtn.click()
        return new MXPFindPersonalizedPage(this.email)
    }

    async goToOffersPage() {
        await this.isDisplayed()
        await this.loanOfferBtn.click()
        return new MXPLoanOffersPage(this.email)
    }

}

module.exports = LoanOfferSectionPage