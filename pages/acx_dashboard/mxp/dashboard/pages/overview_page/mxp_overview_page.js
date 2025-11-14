/**
 * @author mhuang
 * @date 03-11-2024
*/

const WelcomeSectionPage = require('../../../../shared_components/welcome_section_page')
const AcxMxpBasePage = require('../../mxp_overview_base_page.js')

//Sections
const DebtGraphSectionPage = require('./overview_debt_graph_section_page.js')
const CheckOutSectionPage = require('./overview_loan_offer_section_page.js')
const DebtOverviewSectionPage = require('./overview_debt_overview_section_page.js')
const HighInterestSectionPage = require('./overview_high_interest_section_page.js')
const YourOtherDebtSectionPage = require('./overview_your_other_debt_section_page.js')
const BarGraphSectionPage = require('../../components/bar_graph_section_page.js')
const DtiCalculationCardPage = require('./components/dti_calculator_card_page.js')
const TopTwoCardsPage = require('./overview_top_two_cards_section_page.js')
const MXPInterstitialLoadingPage = require('../../../onboarding/interstitial_loading/mxp_interstitial_loading_page.js')

class MXPOverviewPage extends AcxMxpBasePage {

    constructor(email) {
        super(email)
        //User info
        this.email = email

        this.welcomeSection = new WelcomeSectionPage()
        this.interstitialLoadingStep = new MXPInterstitialLoadingPage(email)
        //Sections
        this.topTwoCardsSection = new TopTwoCardsPage()
        this.dtiCalculationCard = new DtiCalculationCardPage()
        this.debtGraphSection = new DebtGraphSectionPage(email)
        this.loanCheckOutSection = new CheckOutSectionPage(email)
        this.debtOverviewSection = new DebtOverviewSectionPage(email)
        this.highInterestSection = new HighInterestSectionPage(email)
        this.barGraphSectionPage = new BarGraphSectionPage(email, this.pagePath)
        this.yourOtherDebtSection = new YourOtherDebtSectionPage(email)

    }

    get pagePath() { return `${super.pagePath}` }
    get pageInfo() {
        return {
            title: 'Dashboard Overview' + this.titleSuffix
        }
    }

    get setPasswordEmailContent() {
        return {
            subject: 'Take a minute to create your password'
        }
    }

    // Dashboard Overview Methods
    async isDisplayed() {
        await this.welcomeSection.isDisplayed()
        await this.topTwoCardsSection.isDisplayed()
    }

    async verifySetPasswordEmail(email, wasSent = false) {
        if (wasSent) {
            await this.getEmailFromMailosaur(email, this.setPasswordEmailContent.subject, true)
        } else {
            await browser.pause(3500) //Wait for potential email send
            await this.verifyEmailIsNotPresent(email, this.setPasswordEmailContent.subject)
        }
    }

    async isAchievePaymentHigherThanCfos() {
        return await this.debtGraphSection.isDebtGraphWithAROfferLoadedInOverview()
    }

}

module.exports = MXPOverviewPage