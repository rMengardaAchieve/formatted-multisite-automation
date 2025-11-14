/**
 * @author drodriguezFDR
 * @date 05-03-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const dayjs = require('dayjs')
const sharedDashboardData = require('../../../../../../../data/acx_dashboard/shared_dashboard_data')
class CreditScoreCardComponentPage {

    constructor(containerLocator = '') {
        this.container = containerLocator
    }

    // Selectors
    get scoreTitle() { return $(`${this.container} [data-testid=credit-score-title]`) }
    get scoreUpdateDate() { return $(`${this.container} [class*=CreditScoreCard_as] > span:nth-child(2)`) }
    get scoreValue() { return $(`${this.container} [data-testid=credit-score-value]`) }
    get scoreDescription() { return $(`${this.container} [data-testid=credit-score-description]`) }
    get outOfRange() { return 'Out of range' }

    // Text
    getScoreCardContent() {
        if (this.lastUpdateDate != null) this.lastUpdateDate = dayjs(this.lastUpdateDate.slice(0, 10)).format('MMM DD')
        return {
            title: 'Credit score',
            update: `as of ${this.lastUpdateDate}`,
            value: this.creditScore,
            description: sharedDashboardData.getCreditScoreRate(this.creditScore)
        }
    }

    //METHODS
    async isDisplayed() {
        await this.scoreTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.scoreTitle.waitForDisplayed({ reverse: true })
        await this.scoreValue.waitForDisplayed({ reverse: true })
        await this.scoreDescription.waitForDisplayed({ reverse: true })
    }

    isOutOfRange(creditScore) {
        return this.getScoreCardContent(creditScore).description === this.outOfRange
    }

    async validateCreditScoreCard(creditScore, lastUpdateDate = null) {
        this.creditScore = creditScore
        this.lastUpdateDate = lastUpdateDate
        if (this.isOutOfRange(creditScore)) {
            logger.log('validateCreditScoreCard | Credit score is out of range. Verifying card is not displayed')
            await this.isNotDisplayed()
        } else {
            await this.isDisplayed()
            await this.scoreTitle.validateText(this.getScoreCardContent().title)
            await this.scoreValue.validateText(this.getScoreCardContent().value)
            await this.scoreDescription.validateText(this.getScoreCardContent().description)

            if (lastUpdateDate != null) {
                await this.scoreUpdateDate.validateText(this.getScoreCardContent().update)
            }
        }
    }

}

module.exports = CreditScoreCardComponentPage