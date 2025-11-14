/**
 * @author drodriguezFDR
 * @date 02-27-2024
*/

const { getDtiDescriptionByPercentage } = require('../../../../../data/acx_dashboard/shared_dashboard_data.js')
const { DTI_GOOD, DTI_FAIR, DTI_HIGH } = require('../../../../../data/constants/mxp_constants.js')
const utils = require('../../../../../utils/utils.js')
const AcxMxpBasePage = require('../mxp_overview_base_page.js')
let dtiDetailPageContent

class MXPDebtToIncomePage extends AcxMxpBasePage {

    constructor() {
        super()
    }

    get pagePath() { return `${super.pagePath}/debt-to-income` }
    get pageInfo() {
        return {
            title: 'Debt to Income' + this.titleSuffix
        }
    }

    //Locators
    get backBtn() { return $('[data-testid=back-btn]') }
    get title() { return $('[data-testid=dti-title]') }
    get subtext() { return $('[data-testid=dti-subtext]') }

    get leftGraphLabel() { return $('[data-testid=dti-left-copy]') }
    get rightGraphLabel() { return $('[data-testid=dti-right-copy]') }

    get formTitle() { return $('[data-testid=dti-form-title]') }
    get formSubtext() { return $('[data-testid=dti-form-subtext]') }
    get monthlyIncomeLabel() { return $('[data-testid=dti-monthly-income-label]') }
    get monthlyIncomeTooltip() { return $('[data-testid=dti-monthly-income-label] > svg') }
    get monthlyIncomeInput() { return $('[class*=DTICalculator_inputs] > [class*=DTICalculator_input]:nth-child(1) div[inputmode=numeric]') }

    get monthlyDebtLabel() { return $('[data-testid=dti-monthly-debt-label]') }
    get monthlyDebtTooltip() { return $('[data-testid=dti-monthly-debt-label] > svg') }
    get monthlyDebtInput() { return $('[class*=DTICalculator_inputs] > [class*=DTICalculator_input]:nth-child(2) div[inputmode=numeric]') }

    get dtiCalculatorCta() { return $('[class*=DTICalculator_button] > button') }

    //DTI Results locators
    get dtiAlertState() { return $('[data-testid=dti-alert-state]') }
    get dtiResultPercentage() { return $('[class*=DTIStates_dti-cop] > span') }
    get dtiDebtLabel() { return $('[data-testid=dti-numbers-title-container] > span:nth-child(1)') }
    get dtiRemainingIncomeLabel() { return $('[data-testid=dti-numbers-title-container] > span:nth-child(2)') }

    get dtiDebtAmount() { return $('[data-testid=dti-numbers-amount-container] > span:nth-child(1)') }
    get dtiRemainingIncomeAmount() { return $('[data-testid=dti-numbers-amount-container] > span:nth-child(2)') }
    get recalculateBtn() { return $('[data-testid=dti-recalculate]') }
    get ratioCopyState() { return $('[data-testid=ratio-copy-state]') }
    get dtiColoredHeader() { return $('[data-testid=dti-colored-header]') }
    get dtiColoredCopy() { return $('[data-testid=dti-colored-copy]') }
    get dtiRatioInsightsTitle() { return $('[data-testid=dti-insights-title]') }
    get dtiRatioInsightsListItems() { return $$('[data-testid=dti-insights-list] > li') }
    get dtiNextStepTitle() { return $('[data-testid=dti-next-step-title]') }
    get dtiNextStepSubtext() { return $('[data-testid=dti-next-step-subtext]') }
    get dtiNextStepListItems() { return $$('[data-testid=dti-next-step-list] > li') }

    get sharedContent() {
        return {
            title: 'Debt-to-income (DTI) ratio',
            subtext: 'Learn about your debt-to-income ratio and get custom recommendations for debt help.', //Figma Inconsistencies
        }
    }

    get unknownFormContent() {
        return {
            leftGraphLabel: 'Income remaining',
            rightGraphLabel: 'Debt/expenses (est.)',
            dtiValue: '--%',
            dtiStateDesc: 'unknown',
            unlockTitle: 'Unlock your DTI ratio',
            unlockDesc: 'See how well you’re handling debt and where you stand with lenders. ',
            monthlyIncomeLabel: 'Monthly gross income (estimated)',
            monthlyDebtLabel: 'Monthly debt expenses (estimated)',
            ctaText: 'Calculate'
        }
    }

    setDetailContent(dtiPercentage, monthlyIncome, monthlyDebt) {
        dtiDetailPageContent = {
            alertTitle: this.getAlertTitle(dtiPercentage),
            ratioPercentage: `${dtiPercentage}%`,
            leftGraphLabel: 'Debt & expenses (est.)',
            rightGraphLabel: 'Income remaining',
            debtAmount: utils.formatValueToStringCurrency(monthlyDebt),
            remainingAmount: utils.formatValueToStringCurrency(monthlyIncome - monthlyDebt),
            recalculateCtaText: 'Re-calculate',
            dtiInsights: { ...{ title: 'Your DTI ratio insights' }, ...this.getRatioInsightsContent(dtiPercentage) },
            nextStep: this.getNextStepsContent(dtiPercentage)
        }
    }

    getDetailPageContent() { return dtiDetailPageContent }

    //Helpers
    getAlertTitle(dtiPercentage) {
        if (getDtiDescriptionByPercentage(dtiPercentage) == DTI_GOOD) {
            return 'DTI ratio good'
        } else if (getDtiDescriptionByPercentage(dtiPercentage) == DTI_FAIR) {
            return 'DTI ratio fair'
        } else {
            return 'DTI ratio needs work'
        }
    }

    getRatioInsightsContent(dtiPercentage) {
        if (getDtiDescriptionByPercentage(dtiPercentage) == DTI_GOOD) {
            return {
                ratio: `Your DTI ratio is good. Congrats! With ${dtiPercentage}% of your income going toward debt, you have a good handle on money and may have favorable chances for lending.`, //Figma Inconsistencies
                items: [
                    'Good cash flow: you likely have money left over to take on more debt after bills',
                    'Good approval chances: lenders see your DTI as favorable for a new mortgage, personal loan, & more'
                ]
            }
        } else if (getDtiDescriptionByPercentage(dtiPercentage) == DTI_FAIR) {
            return {
                ratio: `Your DTI ratio is fair. You may feel money is tighter than you'd like. With ${dtiPercentage}% of your income going toward debt, your debt stress could be high.`, //Figma Inconsistencies
                items: [
                    `OK cash flow: ${dtiPercentage}% of your income is going toward debt and expenses, which could leave money tight for emergencies`,
                    'OK approval chances: Most lenders may be cautious about lending you money or extending you more credit' //Figma Inconsistencies
                ]
            }
        } else {
            return {
                ratio: `Your DTI ratio needs work. You may feel money is tight, with little left over. With ${dtiPercentage}% of your income toward debt, lenders may not approve loans that may add to your debt stress.`,
                items: [
                    `Low cash flow: ${dtiPercentage}% of your income is going toward debt and expenses, which could leave money tight for emergencies`,
                    'Lower approval chances: lenders may not lend you more money or extend you more credit'
                ]
            }
        }
    }

    getNextStepsContent(dtiPercentage) {
        if (getDtiDescriptionByPercentage(dtiPercentage) == DTI_GOOD) {
            return {
                title: 'Next step: Maintain low DTI ratio',
                subtext: 'Maintain your low DTI ratio and take steps to reduce high-interest debt so you continue to be financially healthy.',
                items: [
                    'Put extra money toward debt. You likely have money left over to pay more than minimums to pay debt faster.',
                    'Refinance or consolidate your high-interest debt. You could lower interest rates, save more each month, and get rid of debt faster.',
                    'Meet your financial goals with fixed-rate loans. Fund your goals with low fixed-rate loans to reduce your payments vs. credit cards.'
                ]

            }
        } else if (getDtiDescriptionByPercentage(dtiPercentage) == DTI_FAIR || getDtiDescriptionByPercentage(dtiPercentage) == DTI_HIGH) {
            return {
                title: 'Next step: Take action to lower DTI',
                subtext: 'Take steps now to reduce your debt stress, grow money left over, and have a better financial future.',
                items: [
                    'Control your debt and expenses to avoid adding on more debt. Create a budget and reduce expenses.',
                    'Pay down debt. Put more money toward debt to pay it off faster if you have extra funds.',
                    'Lower your debt stress by reducing your DTI to 36% or less.'
                ]

            }
        }
    }

    // Methods
    async isDisplayed() {
        await this.title.waitForDisplayed()
        await this.subtext.waitForDisplayed()
    }

    async isDisplayedWithCalculatorForm() {
        await this.isDisplayed()
        await this.monthlyDebtInput.waitForDisplayed()
    }

    async isDisplayedWithResults() {
        await this.isDisplayed()
        await this.recalculateBtn.waitForDisplayed()
    }

    /**
     * 
     * @param {JSON} dtiDbObj expected obj example: { dti: 60, monthlyIncome: 10000, monthlyDebt: 6000 }
     */
    async validateDtiResultDetails(dtiDbObj) {
        this.setDetailContent(dtiDbObj.dti, dtiDbObj.monthlyIncome, dtiDbObj.monthlyDebt)
        this.logger.log(this.getDetailPageContent())
        await this.verifyTitleSection()
        await this.verifyAlertSection()
        await this.verifyYourRatioSection()
        await this.verifyNextStepSection()
    }

    //Assertions by sections
    async verifyTitleSection() {
        await this.title.validateText(this.sharedContent.title)
        await this.subtext.validateText(this.sharedContent.subtext)
    }

    async verifyAlertSection() {
        await this.dtiAlertState.validateText(this.getDetailPageContent().alertTitle)
        await this.dtiResultPercentage.validateText(this.getDetailPageContent().ratioPercentage)

        await this.dtiDebtLabel.validateText(this.getDetailPageContent().leftGraphLabel)
        await this.dtiRemainingIncomeLabel.validateText(this.getDetailPageContent().rightGraphLabel)
        await this.dtiDebtAmount.validateText(this.getDetailPageContent().debtAmount)
        await this.dtiRemainingIncomeAmount.validateText(this.getDetailPageContent().remainingAmount)

        await this.recalculateBtn.validateText(this.getDetailPageContent().recalculateCtaText)
    }

    async verifyYourRatioSection() {
        //Ratio top copy
        await this.ratioCopyState.validateText(this.getDetailPageContent().dtiInsights.ratio)
        //Insights
        await this.dtiRatioInsightsTitle.validateText(this.getDetailPageContent().dtiInsights.title)
        for (const [index, elem] of (await this.dtiRatioInsightsListItems).entries()) {
            this.logger.log(this.getDetailPageContent().dtiInsights.items[index])
            await elem.validateText(this.getDetailPageContent().dtiInsights.items[index])
        }
    }

    async verifyNextStepSection() {
        await this.dtiNextStepTitle.validateText(this.getDetailPageContent().nextStep.title)
        await this.dtiNextStepSubtext.validateText(this.getDetailPageContent().nextStep.subtext)
        for (const [index, elem] of (await this.dtiNextStepListItems.entries())) {
            this.logger.log(this.getDetailPageContent().nextStep.items[index])
            await elem.validateText(this.getDetailPageContent().nextStep.items[index])
        }
    }
}

module.exports = MXPDebtToIncomePage