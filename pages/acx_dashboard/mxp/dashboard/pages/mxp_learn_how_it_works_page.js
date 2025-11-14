/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const AcxMxpBasePage = require('../mxp_overview_base_page')
const sharedDashboardData = require('../../../../../data/acx_dashboard/shared_dashboard_data')
const CfosDebtFutureSectionPage = require('./overview_page/overview_debt_graph_section_page')

class MXPLearnHowItWorksPage extends AcxMxpBasePage {

    constructor(email, offerData) {
        super(email)
        this.email = email
        this.offerData = offerData
        this.cfosDebtFutureSection = new CfosDebtFutureSectionPage(email)
    }

    get pagePath() { return `${super.pagePath}/learn-how-it-works` } //TODO: Disclosures is a page component that has 3 different routes (like articles)
    get pageInfo() {
        return {
            title: 'Dashboard Overview' + this.titleSuffix
        }
    }
    //Locators
    get backBtn() { return $('a[class*=BackLink_back-link]') }
    //   div[class*=LearnHowItWorks_grid-item] > div:nth-child(2) span[class*=Typo]
    get listContainer() { return '[data-testid=how-it-works-list-container]' }
    get title() { return $('[data-testid=how-it-works-title]') }
    get subtitle() { return $('[data-testid=how-it-works-subheader]') }
    get listItems() { return $$(`${this.listContainer} span[class*=Typo]`) }
    get latestSteps() { return $(`${this.listContainer} ~ div > span`) }

    get getStarted() { return $('[data-testid=bar-chart-get-started-cta-1]') }

    //Content
    get pageContent() {
        return {
            title: 'Get rid of debt and for less than you owe',
            subtitle: `You could save on the total cost of high-interest debt and get rid of debt faster than minimum payments with ${sharedDashboardData.getBrandDisclosureGlossary().longTitle}`,
            blueItems: [
                'Instead of paying creditors individually, you make one monthly deposit into a Dedicated Account that funds settlements you approve.',
                'We negotiate with your creditors for you to reduce what you owe—freeing up cash for other expenses.',
                'After you approve your settlement, payments are sent to your creditor from your Dedicated Account to pay down your debt.'
            ],
            latestSteps: 'Once all your enrolled debts go through these steps, your debt is resolved!',
            cta: 'Get started'
        }
    }

    // Methods
    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.backBtn.isDisplayed()
    }

    async goBack() {
        await this.backBtn.waitForClickable()
        await this.backBtn.isDisplayed()
        await this.backBtn.click()
    }

    async validateContent(userOffersObj) {
        await this.isDisplayed()
        await this.title.validateText(this.pageContent.title)
        await this.subtitle.validateText(this.pageContent.subtitle)
        await this.verifyItemsContent()
        await this.latestSteps.validateText(this.pageContent.latestSteps)
        await this.getStarted.validateText(this.pageContent.cta)
        //Validating graph
        await this.validateCfosDebtFutureSectionWithAr(userOffersObj)
    }

    async validateCfosDebtFutureSectionWithAr(userOffersObj) {
        await this.setCreditAndLoanInfo(userOffersObj)
        let userData = await this.getCreditAndLoanInfo()

        await this.cfosDebtFutureSection.validateSectionContent(userData.cfosDataBasedAR, userData.loanOffers.ar)
    }

    async verifyItemsContent() {
        await this.isDisplayed()
        for (const [index, elem] of (await this.listItems).entries()) {
            await elem.validateText(this.pageContent.blueItems[index])
        }
    }

}

module.exports = MXPLearnHowItWorksPage