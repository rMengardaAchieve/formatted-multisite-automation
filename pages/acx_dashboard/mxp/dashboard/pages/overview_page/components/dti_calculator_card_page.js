/**
 * @author drodriguezFDR
 * @date 02-28-2024
*/

const sharedDashboardData = require('../../../../../../../data/acx_dashboard/shared_dashboard_data.js')
const MXPDebtToIncomePage = require('../../mxp_debt_to_income_page.js')
let dtiResultContent

class DTIRatioCalculatorCard {

    // Selectors
    get dtiTitle() { return $('[data-testid=dti-title]') }
    get dtiDesc() { return $('[data-testid=dti-desc]') }
    get dtiUnknownResultValue() { return $('[data-testid=dti-result-value]') }
    get dtiUnknownResultDescription() { return $('[data-testid=dti-result-desc]') }
    get dtiResultValue() { return $('[data-testid=dti-value]') }
    get dtiResultDescription() { return $('[data-testid=dti-subtitle]') }
    get dtiLink() { return $('[data-testid=dti-cta]') }

    // Text
    get dtiTitleContent() { return 'Debt-to-income ratio calculator' }
    get dtiUnknownContent() {
        return {
            title: this.dtiTitleContent,
            desc: 'Find out how much income goes to debt & your loan chances to borrow more.',
            dtiResultValue: '--%',
            dtiResultDesc: 'unknown',
            dtiCtaText: 'Calculate your DTI'
        }
    }

    /**
     * This method will set the card content sending the dtiPercetange.
     * @param {*} dtiPercentage 
     */
    setDtiResultContent(dtiPercentage) {
        dtiResultContent = {
            title: this.dtiTitleContent,
            desc: this.getDtiResultDescByPercentage(dtiPercentage),
            dtiResultValue: `${dtiPercentage}%`,
            dtiResultDesc: `${sharedDashboardData.getDtiDescriptionByPercentage(dtiPercentage)}`,
            dtiCtaText: 'View details'
        }
    }

    getDtiResultDescByPercentage(dtiPercentage) {
        if (dtiPercentage >= 0 && dtiPercentage <= 35) {
            return `Debt takes up ${dtiPercentage}% of your income. Keep up the good work to maintain your low DTI!`
        } else if (dtiPercentage >= 36 && dtiPercentage <= 49) {
            return `Debt takes up ${dtiPercentage}% of your income. Try to lower debt and improve your finances.`
        } else if (dtiPercentage >= 50 && dtiPercentage <= 100) {
            return `Debt takes up ${dtiPercentage}% of your income. Take action now to reduce your debt stress.`
        } else {
            throw new Error('getDtiResultDescByPercentage | Out of range')
        }
    }

    get dtiResultContent() { return dtiResultContent } //If data is empty we need to use setDtiResultContent before just to get all info calculated

    //METHODS
    async isDisplayed() {
        await this.dtiTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.dtiTitle.waitForDisplayed({ reverse: true })
        await this.dtiUnknownResultValue.waitForDisplayed({ reverse: true })
        await this.dtiLink.waitForDisplayed({ reverse: true })
    }

    async validateUnknownCard() {
        await this.isDisplayed()
        await this.dtiTitle.validateText(this.dtiUnknownContent.title)
        await this.dtiDesc.validateText(this.dtiUnknownContent.desc)
        await this.dtiUnknownResultValue.validateText(this.dtiUnknownContent.dtiResultValue)
        await this.dtiUnknownResultDescription.validateText(this.dtiUnknownContent.dtiResultDesc)
        await this.dtiLink.validateText(this.dtiUnknownContent.dtiCtaText)
        await this.dtiLink.click()
        return new MXPDebtToIncomePage()
    }

    async validateDtiResultsCard(dtiPercentage) {
        await this.isDisplayed()
        await this.setDtiResultContent(dtiPercentage)
        await this.dtiTitle.validateText(this.dtiResultContent.title)
        await this.dtiDesc.validateText(this.dtiResultContent.desc)
        await this.dtiResultValue.validateText(this.dtiResultContent.dtiResultValue)
        await this.dtiResultDescription.validateText(this.dtiResultContent.dtiResultDesc)
        await this.dtiLink.validateText(this.dtiResultContent.dtiCtaText)
        return await this.goToDtiPage()
    }

    async goToDtiPage() {
        await this.isDisplayed()
        await this.dtiLink.click()
        return new MXPDebtToIncomePage()
    }

}

module.exports = DTIRatioCalculatorCard