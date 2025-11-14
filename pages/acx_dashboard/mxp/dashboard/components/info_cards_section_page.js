/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const sharedDashboardData = require('../../../../../data/acx_dashboard/shared_dashboard_data')
const utils = require('../../../../../utils/utils')

class InfoCardsSectionPage {

    //Top Container
    getTopTwoCardsContainerLocator() { return 'div[class*=Overview_grid-item-two-cards]' }
    getTopBottomCardsContainerLocator() { return 'div[class*=CreditOverviewSection_cards]' }

    //High Interest debt balance card
    get highInterestDebtCardTitle() { return $('[class*=HighInterestDebtCard_header]') }
    get highInterestDebtCardAmount() { return $('[class*=HighInterestDebtCard_amount]') }
    get highInterestDebtCardCreditors() { return $('[class*=HighInterestDebtCard_copy]') }

    //Credit score card
    get topCreditScoreCardTitle() { return $(`${this.getTopTwoCardsContainerLocator} [class*=CreditScoreCard_header]`) }
    get topCreditScoreCardAmount() { return $(`${this.getTopTwoCardsContainerLocator} [class*=CreditScoreCard_credit-score] > span`) }
    get topCreditScoreCardCreditors() { return $(`${this.getTopTwoCardsContainerLocator} [class*=CreditScoreCard_copy] > span`) }

    get bottomCreditScoreCardTitle() { return $(`${this.getTopBottomCardsContainerLocator} [class*=CreditScoreCard_header]`) }
    get bottomCreditScoreCardAmount() { return $(`${this.getTopBottomCardsContainerLocator} [class*=CreditScoreCard_credit-score] > span`) }
    get bottomCreditScoreCardCreditors() { return $(`${this.getTopBottomCardsContainerLocator} [class*=CreditScoreCard_copy] > span`) }

    //Credit score card
    get creditCardUtilizationTitle() { return $('[class*=CreditUtilization_header]') }
    get creditCardUtilizationAmount() { return $('[class*=CreditUtilization_percentage] > span') }
    get creditCardUtilizationCreditors() { return $('[class*=CreditUtilization_percent-copy] > span') }

    //Cards Content
    getHighInterestDebtBalanceContent(amount, creditors) {
        return {
            title: 'High-interest debt balance',
            amount: utils.formatValueToStringCurrency(amount),
            creditors: `across ${creditors} creditors`,
            vantageTooltip: 'A VantageScore evaluates your creditworthiness based on factors like payment history and credit utilization. It ranges from 300 to 850, ' +
                'with scores above 661 considered good or better.'
        }
    }

    getCreditContent(score) {
        return {
            title: 'Credit score',
            score: score,
            scoreDetail: sharedDashboardData.getCreditScoreRate(score)
        }
    }

    getCreditCardUtilizationContent(score) {
        return {
            title: 'Credit card utilization',
            score: score,
            scoreDetail: sharedDashboardData.getCreditCardUtilizationScoreRate(score)
        }
    }

    //Methods
    async isDisplayed() {
        await this.highInterestDebtCardTitle.waitForExist()
        await this.highInterestDebtCardTitle.waitForDisplayed()
    }

}

module.exports = InfoCardsSectionPage