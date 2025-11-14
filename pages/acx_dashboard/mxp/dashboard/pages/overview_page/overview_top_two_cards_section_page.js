/**
 * @author drodriguezFDR
 * @date 05-03-2024
*/

const utils = require('../../../../../../utils/utils')
const AcxMxpBasePage = require('../../mxp_overview_base_page')
const CreditCardUtilizationComponentPage = require('./components/credit_card_utilization_page')
const CreditScoreCardComponentPage = require('./components/credit_score_card_page')

class TopTwoCardsPage extends AcxMxpBasePage {

    get topHeaderContainer() { return '[class*="FinancialOverviewSection"]' }
    constructor() {
        super()
        this.creditScoreCardComponent = new CreditScoreCardComponentPage(this.topHeaderContainer) //Achieve brand Only
        this.creditCardUtilizationComponent = new CreditCardUtilizationComponentPage(this.topHeaderContainer) //FDR brand Only
    }

    // Selectors
    get highInterestDebtBalanceTitle() { return $('[data-testid="high-interest-balance-title"]') }
    get highInterestDebtBalanceAmount() { return $('[data-testid="high-interest-balance-amount-container"]') }
    get highInterestDebtBalanceCreditors() { return $('[data-testid="high-interest-debt-creditors"] > span') }

    // Text
    getHighInterestCardContent(amount, creditors) {
        return {
            title: 'High-interest debt balance',
            amount: utils.getFormattedAmount(amount),
            creditors: `across ${creditors} creditors`
        }
    }

    async isDisplayed() {
        await this.highInterestDebtBalanceTitle.waitForDisplayed()
    }

    async validateHighInterestDebtBalanceCard(amount, creditors) {
        await this.highInterestDebtBalanceTitle.waitForDisplayed()
        let content = this.getHighInterestCardContent(amount, creditors)
        await this.highInterestDebtBalanceTitle.validateText(content.title)
        await this.highInterestDebtBalanceAmount.validateText(content.amount)
        await this.highInterestDebtBalanceCreditors.validateText(content.creditors)
    }

    async validateCreditScore(creditScore, lastUpdate) {
        await this.creditScoreCardComponent.validateCreditScoreCard(creditScore, lastUpdate)
    }

    async validateCreditCardUtilization(ccUtilization) {
        await this.creditCardUtilizationComponent.validateCreditCardUtilization(ccUtilization)
    }

    /**
     * @param {*} userCreditInfo this json is returned from mxp_spinwheel_data_getter. We can get a example using setCreditAndLoanInfo and getCreditAndLoanInfo from overview POM
     */
    async validateSectionContent(userCreditInfo) {
        await this.validateHighInterestDebtBalanceCard(userCreditInfo.ceilFormattedHighInterestDebt, userCreditInfo.totalCreditors)

        if (utils.isAchieveExecution()) {
            //Achieve brand
            await this.validateCreditScore(userCreditInfo.creditScore, userCreditInfo.creditScoreAsOfData)
            await this.validateCreditCardUtilization(userCreditInfo.creditCardUtilization) //Unified in the same section
        } else {
            //FDR brand 
            await this.validateCreditCardUtilization(userCreditInfo.creditCardUtilization)
            await this.creditScoreCardComponent.isNotDisplayed()
        }
    }
}

module.exports = TopTwoCardsPage