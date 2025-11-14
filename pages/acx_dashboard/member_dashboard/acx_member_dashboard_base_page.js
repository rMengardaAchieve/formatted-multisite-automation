/**
 * @author drodriguezFDR
 * @date 06-03-2024
*/

const { isUrlEndingWithPagePath } = require('../../../utils/utils.js')
const AchieveDashboardBasePage = require('../acx_dashboard_base_page.js')
const AplMemberCardPage = require('./products/apl_member_card_page.js')
const AhlMemberCardPage = require('./products/ahl_member_card_page.js')
const NotificationSectionPage = require('./components/notification_section_page.js')
const ArMemberCardPage = require('./products/ar_member_card_page.js')
const SurveySectionPage = require('./components/survey_component_page.js')

class AcxMemberDashboardBasePage extends AchieveDashboardBasePage {

    //get pagePath() { return `${super.pagePath}` }

    constructor(email) {
        super(email)

        //Products POM (Some methods will be consumed by offers page)
        this.aplMemberCard = new AplMemberCardPage()
        this.ahlMemberCard = new AhlMemberCardPage()
        this.arMemberCard = new ArMemberCardPage()

        //Shared components
        this.notificationBannerSection = new NotificationSectionPage()
        this.surveySection = new SurveySectionPage()
    }

    //METHODS
    get getMemberDashboardUrl() { return this.baseUrlWithoutSlash + this.pagePath }

    async checkIfButtonIsDisabled(continueButtonElement) {
        return (await continueButtonElement.getAttribute('class')).includes('Mui-disabled') && !(await continueButtonElement.isClickable())
    }

    async isDisplayed() {
        await browser.waitForPageToLoad()
        this.logger.log(`Verify user is on ${this.pagePath} and the page is displayed`)
        await browser.waitUntil(async () => { return isUrlEndingWithPagePath(await browser.getUrl(), this.pagePath) }, { timeout: 60000, timeoutMsg: `Expected user to be on ${this.pagePath}` })
    }

    async verifySurveyCardContent() {
        await this.surveySection.verifySurveyContent()
        await this.surveySection.verifySurveyCloseAndRefresh()
    }

    //Member Cards Visibility
    async verifyAplMemberCardIsVisible() {
        await this.aplMemberCard.waitForCardToBeLoaded()
    }

    async verifyAplMemberCardIsNotVisible() {
        await this.aplMemberCard.isNotDisplayed()
    }

    async verifyAhlMemberCardIsVisible() {
        await this.ahlMemberCard.isDisplayed()
    }

    async verifyAhlMemberCardIsNotVisible() {
        await this.ahlMemberCard.isNotDisplayed()
    }

    async verifyArMemberCardIsVisible() {
        await this.arMemberCard.isDisplayed()
    }

    async verifyArMemberCardIsNotVisible() {
        await this.arMemberCard.isNotDisplayed()
    }

}

module.exports = AcxMemberDashboardBasePage