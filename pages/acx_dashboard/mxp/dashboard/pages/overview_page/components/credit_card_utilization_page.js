/**
 * @author drodriguezFDR
 * @date 08-15-2024
*/

const sharedDashboardData = require('../../../../../../../data/acx_dashboard/shared_dashboard_data')

class CreditCardUtilizationComponentPage {

    constructor(containerLocator = '') {
        this.container = containerLocator
    }

    // Selectors
    get utilizationTitle() { return $(`${this.container} [data-testid=credit-utilization-title]`) }
    get utilizationValue() { return $(`${this.container} [data-testid=credit-utilization-value]`) }
    get utilizationDescription() { return $(`${this.container} [data-testid=credit-utilization-description]`) }

    // Text
    getCreditCardUtilizationContent() {
        return {
            title: 'Credit card utilization',
            value: `${this.ccUtilization}%`,
            description: sharedDashboardData.getCreditCardUtilizationScoreRate(this.ccUtilization)
        }
    }

    //METHODS
    async isDisplayed() {
        await this.utilizationTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.utilizationTitle.waitForDisplayed({ reverse: true })
        await this.utilizationValue.waitForDisplayed({ reverse: true })
        await this.utilizationDescription.waitForDisplayed({ reverse: true })
    }

    async validateCreditCardUtilization(ccUtilization) {
        this.ccUtilization = ccUtilization
        await this.isDisplayed()
        await this.utilizationTitle.validateText(this.getCreditCardUtilizationContent().title)
        await this.utilizationValue.validateText(this.getCreditCardUtilizationContent().value)
        await this.utilizationDescription.validateText(this.getCreditCardUtilizationContent().description)

    }

}

module.exports = CreditCardUtilizationComponentPage