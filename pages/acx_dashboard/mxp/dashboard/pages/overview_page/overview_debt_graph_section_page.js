/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const sharedDashboardData = require('../../../../../../data/acx_dashboard/shared_dashboard_data')
const utils = require('../../../../../../utils/utils')
const AcxMxpBasePage = require('../../mxp_overview_base_page')
const MXPHowAreTheseNumbersPage = require('../disclosure_page/mxp_disclosure_how_are_these_numbers_page')

class CfosDebtFutureSectionPage extends AcxMxpBasePage {

    // Selectors
    get debtFutureTitle() { return $('[class*=DebtGraphCard_header]') }
    get debtFutureMainText() { return $('span[class*=DebtGraphCard_main-text]') }

    //Skeleton card
    get skeletonCardContainer() { return $('div[class*=SkeletonCard_card]') }

    //CFOS Graph Only
    get graphHeadLabel() { return $('[data-testid=debt-chart-label-y]') }
    get graphHeadBottomLabel() { return $('[data-testid=debt-chart-label-x]') }

    //CFOS Graph + AR
    get arGraphMonthly() { return $('[data-testid=tooltip-Achieve] > div:nth-child(2)') }
    get cfosGraphMonthly() { return $('[data-testid=tooltip-Wait] > div:nth-child(1)') }

    get howAreTheseNumbers() { return $('div[class*=DebtGraphCard_card] [class*=DebtGraphCard_link]') }
    get howItWorks() { return $('div[class*=GraphCardSection] div[class*=DebtGraphCard_card] [class*=DebtGraphCard_link]') }

    //Comparison Section
    get comparisonCfosCardTitle() { return $('[class*=payment-card-container] > div:nth-child(1) div[class*=title-row] span') }
    get comparisonCfosCardValue() { return $('[class*=payment-card-container] > div:nth-child(1) div[class*=payment-row]') }

    get comparisonARCardTitle() { return $('[class*=payment-card-container] > div:nth-child(2) div[class*=title-row] img[alt="Achieve Logo"]') }
    get comparisonARCardValue() { return $('[class*=payment-card-container] > div:nth-child(2) div[class*=payment-row]') }

    //Collapse content
    get arCollapseBtn() { return $('[data-testid="ar-accordion-collapse"]') }
    //Content
    get arCanHelpTitle() { return $('[data-testid="ar-can-help-title"]') }
    get debtsCanHelpTitle() { return $('[data-testid="Debts-we-can-help-with-title"]') }
    get debtsCanHelpList() { return $$('[data-testid="Debts-we-can-help-with-list"] > li') }
    get debtsCantHelpTitle() { return $('[data-testid="Debts-we-can\'t-help-with-title"]') }
    get debtsCantHelpList() { return $$('[data-testid="Debts-we-can\'t-help-with-title"] > li') }
    //Blue banner
    get blueBannerTitle() { return $('[data-testid=ar-agent-call-container] > span:nth-of-type(1)') }
    get blueBannerText() { return $('[data-testid=ar-agent-call-container] > span:nth-of-type(2)') }
    get blueBannerPhone() { return $('[data-testid=ar-agent-call-container] a') }

    // Text
    get titleText() { return 'Look toward a debt-free future' }
    get getGraphLabels() {
        return {
            headLabel: 'Monthly cost of debt with interest',
            footerLabel: 'Time to pay off debt'
        }
    }

    get howAreTheseNumbersCalculatedText() { return 'How are these numbers calculated?' }
    getComparisonSectionText(cfosAmount, arAmount) {
        return {
            cfosTitle: 'Current payments',
            cfosEstimation: `Est. total cost with interest ${utils.getFormattedAmount(cfosAmount)}`,
            arEstimation: `Est. total cost ${utils.getFormattedAmount(arAmount)}`
        }
    }

    getCfosAndARGraphText({ arMonthly = null, cfosMonthly = null }) {
        return {
            unifiedTitle: 'Reduce what you owe and get rid of high-interest debt faster than minimum payments.',
            cfosMonthly: `${utils.getFormattedAmount(cfosMonthly)}/mo`,
            arMonthly: `${utils.getFormattedAmount(arMonthly)}/mo`
        }
    }

    getStaticContentForCollapseSection() {
        return {
            title: `${sharedDashboardData.getBrandDisclosureGlossary().longTitle} could help resolve your unsecured debts (not backed by collateral like a car) for less than you owe.`,
            debtWeCanHelp: {
                title: 'Debts we can help with',
                items: ['Credit or department store cards', 'Most personal loans', 'Medical debt', 'Some private student loans', 'Some payday loans', 'Collections or repossessions', 'Lines of credit', '...and others'],
            },
            debtWeCantHelp: {
                title: 'Debts we can\'t help with',
                achieve: ['Secured loans (HELOC, auto, etc.)', 'Federal student loans', 'Taxes', 'Utility bills', 'Lawsuits', 'Acceleration loans', '...and others'],
                fdr: ['Secured loans (HELOC, auto, etc.)', 'Federal student loans', 'Taxes', 'Utility bills', 'Lawsuits', '...and others']
            },
            coloredSection: {
                achieve: {
                    title: 'Want a custom debt resolution plan?',
                    chat: 'Chat with a Certified Debt Consultant to resolve your debt with a custom plan you can afford.',
                    phone: 'Call (833) 623-2520'
                },
                fdr: {
                    title: 'Want a custom debt-free plan?',
                    chat: 'Chat with a Certified Debt Consultant to resolve your debt in 2-4 years with an affordable plan.',
                    phone: 'Call (833) 741-2526'
                }
            },
            showMore: 'Show more',
            showLess: 'Show less'
        }
    }

    /**
     * 
     * @returns a boolean confirming if graph is loaded in overview page
     */
    async isDebtGraphWithAROfferLoadedInOverview() {
        return await this.arGraphMonthly.isDisplayed()
    }

    async isDisplayed() {
        await this.debtFutureTitle.waitForDisplayed({ timeout: 40000 })
        await this.skeletonCardContainer.waitForDisplayed({ reverse: true })
    }

    /**
     * Will verify if debt graph is visible in Congrats section 
     */
    async isDisplayedCongratsSection() {
        await this.arGraphMonthly.waitForDisplayed()
        await this.comparisonCfosCardTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.debtFutureTitle.waitForDisplayed({ reverse: true })
        await this.skeletonCardContainer.waitForDisplayed({ reverse: true })
    }

    async isDisplayedWithAROffer() {
        await this.isDisplayed()
        await this.comparisonARCardValue.waitForDisplayed()
    }

    async isDisplayedWithoutAROffer() {
        await this.isDisplayed()
        await this.comparisonARCardValue.waitForDisplayed({ reverse: true })
    }

    setPageContent(cfosData, arData) {
        this.content = this.getCfosAndARGraphText({ arMonthly: arData?.formattedMonthlyPayment, cfosMonthly: cfosData.ceilFormat.monthlyPayment })
        this.logger.log('setPageContent | Future graph expected content: ' + JSON.stringify(this.content))
    }

    async validateSectionContent(cfosDataObj, arOfferObj = null) {
        this.setPageContent(cfosDataObj, arOfferObj)

        //Verifying static content
        await this.debtFutureTitle.validateText(this.titleText)

        if (arOfferObj != null) {
            this.logger.log('validateSectionContent | Debt Future | User has AR offer. Validating AR content')
            await this.debtFutureMainText.validateText(this.content.unifiedTitle)
            await this.validateCfosWithARGraph()
            await this.validateComparisonSection(cfosDataObj.ceilFormat.totalCostIncludingInterest, arOfferObj.formattedTotal)

            //Verifying static content
            await this.validateCollapseStaticContentForAR()
        } else {
            this.logger.log('validateSectionContent | Debt Future | User doesn\'t have AR offer. Validating CFOS only content')
            await this.validateCfosOnlyGraph()
            await this.validateComparisonSection(cfosDataObj.ceilFormat.totalCostIncludingInterest)
        }

    }

    async validateSectionContentFromOverviewCongrats(cfosDataObj, arOfferObj = null) {
        this.setPageContent(cfosDataObj, arOfferObj)
        this.logger.log('validateSectionContentFromOverviewCongrats | Debt Future | User has AR offer. Validating AR content')
        await this.validateCfosWithARGraph(false)
        await this.validateComparisonSection(cfosDataObj.ceilFormat.totalCostIncludingInterest, arOfferObj.formattedTotal)
    }

    async validateGraphLabels() {
        await this.graphHeadLabel.validateText(this.getGraphLabels.headLabel)
        await this.graphHeadBottomLabel.validateText(this.getGraphLabels.footerLabel)
    }

    async validateCfosOnlyGraph() {
        this.logger.log('validateCfosOnlyGraph | Debt Future | Validating CFOS only')
        await this.validateGraphLabels()
        await this.debtFutureMainText.validateText(this.content.unifiedTitle)
        await this.cfosGraphMonthly.validateText(this.content.cfosMonthly)

        this.logger.log('validateCfosOnlyGraph | Debt Future | Verifying AR offer is not visible')
        await this.arGraphMonthly.waitForDisplayed({ reverse: true })
    }

    async validateCfosWithARGraph(isFullComponentVisible = true) {
        this.logger.log('validateCfosWithARGraph | Debt Future | Validating CFOS | AR Graph')
        //Graph validation
        await this.validateGraphLabels()
        if (isFullComponentVisible) {
            await this.debtFutureMainText.validateText(this.content.unifiedTitle)
        }

        await this.arGraphMonthly.validateText(this.content.arMonthly)
        await this.cfosGraphMonthly.validateText(this.content.cfosMonthly)

    }

    async validateComparisonSection(cfosAmount, arAmount = null) {
        this.logger.log('validateComparisonSection | Debt Future | Validating Comparison section')
        //CFOS Card
        await this.comparisonCfosCardTitle.validateText(this.getComparisonSectionText().cfosTitle)
        await browser.addStep('validateComparisonSection | Validating CFOS monthly value', utils.removeAdditionalSpacing(await this.comparisonCfosCardValue.getText()) == this.getComparisonSectionText(cfosAmount, arAmount).cfosEstimation)
        //AR Card
        if (arAmount != null) {
            this.logger.log('validateComparisonSection | Debt Future | User has AR offer. Validating AR monthly value')
            await browser.addStep('validateComparisonSection | Validating AR monthly value', utils.removeAdditionalSpacing(await this.comparisonARCardValue.getText()) == this.getComparisonSectionText(cfosAmount, arAmount).arEstimation)
        } else {
            //AR Comparison card shouldn't be visible
            this.logger.log('validateComparisonSection | Debt Future | User doesn\'t have AR offer. Verifying AR comparison is not visible')
            await this.comparisonARCardValue.waitForDisplayed({ reverse: true })
        }
    }

    async verifyHowAreTheseNumbersLink() {
        await this.howAreTheseNumbers.validateText(this.howAreTheseNumbersCalculatedText)
        await this.howAreTheseNumbers.click()
        const howAreTheseNumbersPage = new MXPHowAreTheseNumbersPage(this.email)
        await howAreTheseNumbersPage.isDisplayed()
        await howAreTheseNumbersPage.goBack()
        await this.isDisplayed()
    }

    async goToHowAreTheseNumbers() {
        await this.howAreTheseNumbers.waitForDisplayed()
        await this.howAreTheseNumbers.click()
        return new MXPHowAreTheseNumbersPage(this.email)
    }

    async validateCollapseStaticContentForAR() {
        await this.arCanHelpTitle.waitForDisplayed()
        await this.validateCollapseBehavior() //Verifying Show more/less
        await this.arCollapseBtn.click()//Opening collapse section
        await this.arCanHelpTitle.validateText(this.getStaticContentForCollapseSection().title)
        //Can help
        await this.debtsCanHelpTitle.validateText(this.getStaticContentForCollapseSection().debtWeCanHelp.title)
        await this.verifyCollapseDebtItems(await this.debtsCanHelpList, this.getStaticContentForCollapseSection().debtWeCanHelp.items)
        //Cant help
        await this.debtsCantHelpTitle.validateText(this.getStaticContentForCollapseSection().debtWeCantHelp.title)
        await this.verifyCollapseDebtItems(await this.debtsCantHelpList, this.getStaticContentForCollapseSection().debtWeCantHelp[utils.getBrandConfig()])

        //Blue banner
        await this.blueBannerTitle.validateText(this.getStaticContentForCollapseSection().coloredSection[utils.getBrandConfig()].title)
        await this.blueBannerText.validateText(this.getStaticContentForCollapseSection().coloredSection[utils.getBrandConfig()].chat)
        await this.blueBannerPhone.validateText(this.getStaticContentForCollapseSection().coloredSection[utils.getBrandConfig()].phone)
        await this.blueBannerPhone.validateAttribute('href', `tel:+1${this.getStaticContentForCollapseSection().coloredSection[utils.getBrandConfig()].phone.replace(/[^0-9]/g, '')}`)
    }

    async validateCollapseBehavior() {
        await this.arCanHelpTitle.waitForDisplayed()
        await this.arCollapseBtn.validateText(this.getStaticContentForCollapseSection().showMore)
        await this.arCollapseBtn.click()
        await this.arCollapseBtn.validateText(this.getStaticContentForCollapseSection().showLess)
        await this.arCollapseBtn.click()
        await this.arCollapseBtn.validateText(this.getStaticContentForCollapseSection().showMore)
    }

    async verifyCollapseDebtItems(elements, expectedValues) {
        for (const [index, elem] of await elements.entries()) {
            await elem.validateText(expectedValues[index])
        }
    }

}

module.exports = CfosDebtFutureSectionPage