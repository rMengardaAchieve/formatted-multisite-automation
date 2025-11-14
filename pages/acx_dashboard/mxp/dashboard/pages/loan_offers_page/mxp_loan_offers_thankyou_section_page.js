/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const CfosMonthlyDebtSectionPage = require('../../components/bar_graph_section_page')

class MXPLoanOffersThankYouSectionPage {

    constructor(pagePath, pageInfo) {
        this.pagePath = pagePath
        this.pageInfo = pageInfo
        this.cfosMonthlySection = new CfosMonthlyDebtSectionPage()
    }
    //Elements
    get thankYouTitle() { return $('[class*=ThankYouForApplying_title] > span') }
    get thankYouSubtitle() { return $('[class*=ThankYouForApplying_grid-item] > span') }
    get backToDashboard() { return $('[class*=ThankYouForApplying_container] button') }

    //Content
    getTitleText(firstname) { return `Thank you for applying, ${firstname}` }
    get thankYouTextWithArOffer() { return 'We can\'t find a loan for you but encourage you to take advantage of our Achieve Resolution program.' }
    get thankYouTextWithoutArOffer() { return 'We can\'t find a loan for you but you can continue to learn more about your debt and how to manage it on your dashboard.' }

    // Methods
    async isDisplayed() {
        await this.thankYouTitle.waitForDisplayed({ timeout: 30000 })
        await browser.waitForUrl(this.pagePath)
    }

    async validateContent(firstname, hasAROffer = false) {
        await this.isDisplayed()
        await this.thankYouTitle.validateText(this.getTitleText(firstname))
        if (hasAROffer) {
            await this.thankYouSubtitle.validateText(this.thankYouTextWithArOffer)
            await this.cfosMonthlySection.isDisplayed()
        } else {
            await this.thankYouSubtitle.validateText(this.thankYouTextWithoutArOffer)
        }
    }

    async verifyMonthlyDebtLinks(partnersApiLink) {
        //Verifying How are these numbers link
        await this.cfosMonthlySection.verifyHowAreTheseNumbersLink()
        await this.isDisplayed()
        let currentUrl = await browser.getUrl()
        //Verifying DEX redirection
        await this.cfosMonthlySection.verifyGetStartedLink(partnersApiLink)
        //Going Back to loan-offers page
        await browser.url(currentUrl)
        await this.isDisplayed()
    }

    async doBackToDashboard() {
        await this.isDisplayed()
        await this.backToDashboard.click() //This will back to a page already instanced
    }

}

module.exports = MXPLoanOffersThankYouSectionPage