/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const AcxMxpBasePage = require('../../mxp_overview_base_page')
const MXPLoanOffersComparisonSectionPage = require('./mxp_loan_offers_comparison_section_page')
const MXPLoanOffersThankYouSectionPage = require('./mxp_loan_offers_thankyou_section_page')

class MXPLoanOffersPage extends AcxMxpBasePage {

    get pagePath() { return `${super.pagePath}/loan-offers` } //TODO: Disclosures is a page component that has 3 different routes (like articles)
    get pageInfo() {
        return {
            title: 'Loan Offers' + this.titleSuffix
        }
    }

    constructor(email) {
        super(email)
        this.email = email
        this.thankyouPage = new MXPLoanOffersThankYouSectionPage(this.pagePath, this.pageInfo)
        this.comparisonOfferSection = new MXPLoanOffersComparisonSectionPage(this.pagePath, this.pageInfo)
    }

    //Elements

    // Methods
    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
    }

    convertDuration(duration) {
        let months = duration % 12
        let years = Math.floor(duration / 12)
        if (!months) {
            return `${years} yrs`
        }
        if (!years) {
            return `${months} mos`
        }
        return `${years} yrs ${months} mos`
    }

}

module.exports = MXPLoanOffersPage