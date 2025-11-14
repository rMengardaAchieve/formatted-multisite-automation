/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const { getTradelinesData } = require('../../../../../../data/acx_dashboard/shared_dashboard_data')
const AcxMxpBasePage = require('../../mxp_overview_base_page')
const MXPAccountDetailsPage = require('../mxp_account_details_page')

class HighInterestSectionPage extends AcxMxpBasePage {

    // Selectors
    get overviewContainer() { return $('[class*="Overview_container"]') }

    //Tabs
    get highInterestDebtTab() { return $('[data-testid=highInterestDebtTab]') }
    get otherDebtTab() { return $('[data-testid=otherDebtTab]') }

    getDebtContainer(debtType) { return `(//div[contains(@class,"HighInterestDebtSection_accordion-container") and contains(.,"${debtType}")])` }
    getHighInterestDebtAccordionByNameElement(debtType) { return $(`//div[@data-testid="accordion-toggle" and contains(.,"${debtType}")]`) }

    getViewDetailsByIdElement(debtType, debtId) { return $(`//a[@data-testid="accordion-row-view-details" and contains(@href,"${debtId}")]`) } //Kept debtType to use in a future with data-testid

    // Text
    get titleText() { return 'High-interest debt' }
    get subtitleText() {
        return 'Your high-interest debt includes credit cards and personal loans. We have solutions to help get ' +
            'rid of your debt to improve your financial situation.'
    }

    async isDisplayed() {
        await this.overviewContainer.waitForExist()
        await this.overviewContainer.waitForDisplayed()
    }

    async openAccordionIfNeeded(debtType) {
        if (await this.highInterestDebtTab.getAttribute('aria-selected') && !await this.getHighInterestDebtAccordionByNameElement(debtType).isDisplayed()) {
            this.logger.log(`openAccordionIfNeeded | ${debtType} is not displayed. Going to Other Debt tab`)
            await this.otherDebtTab.click()
        }
        if (await this.getHighInterestDebtAccordionByNameElement(debtType).getAttribute('aria-expanded') == 'false') {
            await this.getHighInterestDebtAccordionByNameElement(debtType).click()
        }
    }

    async verifyAccordionIsOpened(debtType) {
        await this.isDisplayed()
        await this.getHighInterestDebtAccordionByNameElement(debtType).validateAttribute('aria-expanded', true)
    }

    async goToRandomCreditCard(openedCreditCards) {
        let creditCardObj = openedCreditCards[Math.floor((Math.random() * openedCreditCards.length))]
        this.logger.log(`goToRandomCreditCard | Random Credit Card: ${JSON.stringify(creditCardObj)}`)

        await this.openAccordionIfNeeded(getTradelinesData().byTitle.creditCard)
        await this.getViewDetailsByIdElement(getTradelinesData().byTitle.creditCard, creditCardObj.credit_card_id).click()
        return new MXPAccountDetailsPage(this.email, creditCardObj, creditCardObj.credit_card_id)
    }

    async goToRandomNonCCTradeline(openedTradelines, tradelineTypeByTitle, tradelineTypeById) { //WIP: Create a ticket to make this a random non-cc tradeline
        let tradelineObj = openedTradelines[Math.floor((Math.random() * openedTradelines.length))]
        this.logger.log(`goToRandomNonCCTradeline | Random Trade line Card: ${JSON.stringify(tradelineObj)}`)

        await this.openAccordionIfNeeded(tradelineTypeByTitle)
        await this.getViewDetailsByIdElement(tradelineTypeByTitle, tradelineObj[tradelineTypeById]).click()
        return new MXPAccountDetailsPage(this.email, tradelineObj, tradelineObj[tradelineTypeById])
    }
}

module.exports = HighInterestSectionPage