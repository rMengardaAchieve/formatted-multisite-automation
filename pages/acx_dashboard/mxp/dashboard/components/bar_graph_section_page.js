/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const environmentService = require('@ffn/automation-core/utils/wdio/environment_service')
const sharedDashboardData = require('../../../../../data/acx_dashboard/shared_dashboard_data')
const utils = require('../../../../../utils/utils')
const ArDexBasePage = require('../../../../external_sites/dex/ar_dex_basepage')
const MXPHowAreTheseNumbersPage = require('../pages/disclosure_page/mxp_disclosure_how_are_these_numbers_page')
const MXPLearnHowItWorksPage = require('../pages/mxp_learn_how_it_works_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

class BarGraphSectionPage {

    constructor(email, pagePath) {
        this.email = email
        this.pagePath = pagePath
    }
    // Selectors
    get monthlyDebtPaymentTitle() { return $('[class*=BarChartCard_header]') }
    get monthlyDebtPaymentSubtitle() { return $('[data-testid=bar-chart-congrats-container] > span:nth-child(2)') }

    //CFOS Graph
    get cfosGraphMainLabel() { return $('div[class*=BarChartCard_card] div[class*=chart-column-labels]:nth-of-type(2) > div:nth-child(1) span') } //Required data-testid
    get cfosGraphInterest() { return $('div[class*=BarChart_bar-chart-container] div:nth-of-type(2) span[class*=MuiTypography]') }
    get cfosGraphPrincipal() { return $('div[class*=BarChart_bar-chart-container] div:nth-of-type(3) span[class*=MuiTypography]') }
    get cfosGraphEstimated() { return $('div[class*=BarChartCard_card] div[class*=chart-column-labels] > div[class*=column-label-bottom]:nth-of-type(1)') }

    //AR Graph
    get arGraphMainLabel() { return $('[class*=BarChartCard_column-label-top-right] > span') } //Required data-testid
    get arGraphEstimated() { return $('[class*=label-bottom]:nth-of-type(2) > div') }

    //Links
    get howAreTheseNumbers() { return $(`a[href*=${this.howAreTheseNumberPartialLink}`) }
    get getStartedBtn() { return $('[data-testid=bar-chart-get-started-cta]') }
    get learnHowItWorks() { return $('a[href*=how-it-works]') }

    // Text
    get arTitleText() { return 'Congratulations!' }
    getArSubtitleText(cfosMonthlyPayment, arMonthlyPayment) { return `Your debt payments could be ${utils.getFormattedAmount(cfosMonthlyPayment - arMonthlyPayment)}/mo less each month with ${sharedDashboardData.getBrandDisclosureGlossary().longTitle}` }
    getHigherArSubtitleText(currentDuration, achieveDuration) {
        let paidOffDuration = this.getPaidOfDifference(currentDuration, achieveDuration)
        return `Your debt payments could be paid off ${paidOffDuration.years} years and ${paidOffDuration.months} months faster with ${sharedDashboardData.getBrandDisclosureGlossary().longTitle}`
    }
    get cfosTitleText() { return 'Your monthly debt payments' }

    get howAreTheseNumberPartialLink() { return 'how-are-these' }

    //GRAPHS CONTENT
    getCfosGraphText(cfosInterest, cfosPrincipal, cfosEst) {
        return {
            title: 'Continue current payments level',
            interest: `Interest ${utils.getFormattedAmount(cfosInterest)}`,
            principal: `Principal ${utils.getFormattedAmount(cfosPrincipal)}`,
            estimated: `Est. ${utils.getFormattedAmount(cfosEst)}/mo`
        }
    }
    getGraphTitle() { return utils.isAchieveExecution() ? 'Achieve Resolution' : 'Freedom Debt Relief' }
    getArGraphText(arOfferData) {
        return {
            title: this.getGraphTitle(),
            estimated: `Est. ${utils.getFormattedAmount(arOfferData.formattedMonthlyPayment)}/mo`
        }
    }

    get howAreTheseNumbersCalculatedText() { return 'How are these numbers calculated?' }
    get getStartedText() { return 'Get started' }
    get learnHowItWorksText() { return 'Learn how it works' }
    get partnersAPIRedirectionUrl() { return `https://growth-partners-api.${environmentService.getEnvironment()}.ffngcp.com/redirect-urls?offer_id` }

    async isBarGraphDisplayed() {
        await this.isDisplayed()
        return await this.cfosGraphEstimated.isDisplayed()
    }

    async isDisplayed() {
        await this.monthlyDebtPaymentTitle.waitForDisplayed({ timeout: 30000 })
    }

    async isDisplayedWithARoffer() {
        await this.isDisplayed()
        await this.cfosGraphEstimated.waitForDisplayed()
    }

    async isNotDisplayedWithAr() {
        await this.isDisplayed()
        await this.cfosGraphEstimated.waitForDisplayed({ reverse: true })
    }

    async isDisplayedWithoutARoffer() {
        await this.isDisplayed()
        await this.cfosGraphEstimated.waitForDisplayed()
        await this.arGraphEstimated.waitForDisplayed({ reverse: true })
    }

    async verifyArLinksAreDisplayed() {
        this.getStartedBtn.isDisplayed()
        await this.learnHowItWorks.isDisplayed()
    }

    async verifyArLinksAreNotDisplayed() {
        this.getStartedBtn.isDisplayed({ reverse: true })
        await this.learnHowItWorks.isDisplayed({ reverse: true })
    }

    async validateSectionContent(userData, hasArOffer = false) {

        if (hasArOffer) {
            await this.monthlyDebtPaymentTitle.validateText(this.arTitleText)
            await this.monthlyDebtPaymentSubtitle.validateText(this.getArSubtitleText(userData.cfosDataBasedAR.ceilFormat.monthlyPayment, userData.loanOffers.ar.monthly_payment))
            //Validating Graphs            
            await this.validateARGraph(userData.loanOffers.ar)
            await this.validateCfosGraph(userData.cfosDataBasedAR)

            //Validating Links
            await this.verifyArLinksAreDisplayed()
        } else {
            await this.monthlyDebtPaymentTitle.validateText(this.cfosTitleText)
            await this.validateCfosGraph(userData.cfosDataBasedSpinwheel)
            //Validating Links
            await this.verifyArLinksAreNotDisplayed()
        }

    }

    async validateCfosGraph(cfosObjData) {
        let data = this.getCfosGraphText(cfosObjData.ceilFormat.interest, cfosObjData.ceilFormat.principal, cfosObjData.ceilFormat.monthlyPayment)
        logger.log(`validateCfosGraph | Validating cfosData: ${JSON.stringify(data)}`)
        await browser.addStep('validateCfosGraph | Validating Interest value', utils.removeAdditionalSpacing(await this.cfosGraphInterest.getText()) == data.interest)
        await browser.addStep('validateCfosGraph | Validating Principal value', utils.removeAdditionalSpacing(await this.cfosGraphPrincipal.getText()) == data.principal)
        await this.cfosGraphEstimated.validateText(data.estimated)
    }

    async validateARGraph(arGraphData) {
        logger.log(`validateARGraph | Validating AR Graph information: ${JSON.stringify(arGraphData)}`)
        if (utils.isAchieveExecution()) {
            await this.arGraphMainLabel.validateText(this.getArGraphText(arGraphData).title)
        }
        await this.arGraphEstimated.validateText(this.getArGraphText(arGraphData).estimated)
    }

    async validateLinksForCfosGraphOnly() {
        await this.verifyArLinksAreNotDisplayed()
        await this.verifyHowAreTheseNumbersLink()
    }

    async validateLinksForCfosGraphWithAR(partnersApiLink) {
        await this.verifyArLinksAreDisplayed()
        await this.verifyHowAreTheseNumbersLink()
        await this.verifyLearnHowItWorksLink()
        await this.verifyGetStartedLink(partnersApiLink)
    }

    async verifyHowAreTheseNumbersLink() {
        await this.howAreTheseNumbers.validateText(this.howAreTheseNumbersCalculatedText)
        await this.howAreTheseNumbers.click()
        const howAreTheseNumbersPage = new MXPHowAreTheseNumbersPage(this.email)
        await howAreTheseNumbersPage.isDisplayed()
        await howAreTheseNumbersPage.goBack()
        await this.isDisplayed()
    }

    async verifyLearnHowItWorksLink() {
        await this.learnHowItWorks.validateText(this.learnHowItWorksText)
        await this.learnHowItWorks.click()
        const learnHowItWorksPage = new MXPLearnHowItWorksPage(this.email)
        await learnHowItWorksPage.isDisplayed()
        await learnHowItWorksPage.goBack()
        await this.isDisplayed()
    }

    async verifyGetStartedLink(partnersApiLink) {
        await this.getStartedBtn.waitForDisplayed()
        await this.getStartedBtn.validateText(this.getStartedText)
        await this.getStartedBtn.click()
        if (partnersApiLink) {
            await browser.waitForUrl(partnersApiLink)
        } else {
            const dexEnrollPage = new ArDexBasePage()
            await dexEnrollPage.isDisplayed()
        }
    }

    async goToHowAreTheseNumbers() {
        await this.howAreTheseNumbers.waitForDisplayed()
        await this.howAreTheseNumbers.click()
        return new MXPHowAreTheseNumbersPage(this.email)
    }

    async goToLearnHowItWorks() {
        await this.isDisplayed()
        await this.learnHowItWorks.waitForDisplayed()
        await this.learnHowItWorks.click()
        return new MXPLearnHowItWorksPage(this.email)
    }

    async getPaymentDifference() {
        await this.isDisplayed()
        let cfosPayment = (await this.cfosGraphEstimated.getText()).replace(/,/g, '')
        let arPayment = (await this.arGraphEstimated.getText()).replace(/,/g, '')

        return cfosPayment.substring(cfosPayment.indexOf('$') + 1, cfosPayment.lastIndexOf('/')) - arPayment.substring(arPayment.indexOf('$') + 1, arPayment.lastIndexOf('/'))
    }

    async validateCongratsTitleForCfosLowerMonthlyPaymentCase(userData) {
        await this.isDisplayed()

        await this.monthlyDebtPaymentTitle.validateText(this.arTitleText)
        await this.monthlyDebtPaymentSubtitle.validateText(this.getHigherArSubtitleText(userData.cfosDataBasedAR.duration, userData.loanOffers.ar.terms))
    }

    getPaidOfDifference(currentDuration, achieveDuration) {
        return {
            years: Math.round((currentDuration - achieveDuration) / 12) || null,
            months: (currentDuration - achieveDuration) % 12 || null,
        }
    }

}

module.exports = BarGraphSectionPage