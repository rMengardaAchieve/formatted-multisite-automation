/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const sharedDashboardData = require('../../../../../data/acx_dashboard/shared_dashboard_data')
const utils = require('../../../../../utils/utils')
const FaqSectionPage = require('../components/faq_section_page')
const AcxMxpBasePage = require('../mxp_overview_base_page')

class MXPAccountDetailsPage extends AcxMxpBasePage {

    get pagePath() { return `${super.pagePath}/account-details/${this.debtId}` } //TODO: Disclosures is a page component that has 3 different routes (like articles)
    get pageInfo() {
        return {
            title: 'Account Details' + this.titleSuffix
        }
    }

    /*** 
     * @param {*} email 
     * @param {*} debtObj 
     * @param {*} debtId Id Keys are changing depending debtType. So we need to send it on constructor just to get a simple logic
     */
    constructor(email, debtObj, debtId) {
        super(email)
        this.email = email
        this.debtObj = debtObj
        this.debtId = debtId

        //Components
        this.faqComponent = new FaqSectionPage()
    }

    //Elements
    get backBtn() { return $('[data-testid=back-btn]') }
    get title() { return $('[data-testid="card-account-detail-title-container"] > div') }
    get tradelineLast4Digits() { return $('[data-testid="card-account-detail-title-container"] > span') }
    get subheaderHelper() { return $('[data-testid="account-detail-copy"]') }

    //Account type
    get accountTypeContainer() { return '[data-testid=account-detail-type-grid]' }
    get accountTypeLabel() { return $(`${this.accountTypeContainer} [class*=type-column] > span:nth-child(1)`) }
    get accountTypeValue() { return $(`${this.accountTypeContainer} [class*=type-column] > span:nth-child(2)`) }
    get accountStatus() { return $('[data-testid=account-detail-type-grid] [class*=status-container] span') }
    get genericAccountTypeLabel() { return $('[data-testid=account-detail-type-container] > span:nth-child(1)') }
    get genericAccountTypeValue() { return $('[data-testid=account-detail-type-container] > span:nth-child(2)') }

    //Min/Monthly Payment
    get minPaymentLabel() { return $('[data-testid=account-detail-min-payment-container] > span:nth-child(1)') }
    get minPaymentValue() { return $('[data-testid=account-detail-min-payment-container] > span:nth-child(2)') }
    get monthlyPaymentLabel() { return $('[data-testid=account-detail-payment-container] > span:nth-child(1)') }
    get monthlyPaymentValue() { return $('[data-testid=account-detail-payment-container] > span:nth-child(2)') }

    //Balance
    get balanceLabel() { return $('[data-testid=account-detail-balance-container] > span:nth-child(1)') }
    get balanceValue() { return $('[data-testid=account-detail-balance-container] > span:nth-child(2)') }
    get creditLimitLabel() { return $('[data-testid=account-detail-credit-limit-container] > span:nth-child(1)') }
    get creditLimitValue() { return $('[data-testid=account-detail-credit-limit-container] > span:nth-child(2)') }
    get initialBalanceLabel() { return $('[data-testid=account-detail-initial-balance-container] > span:nth-child(1)') }
    get initialBalanceValue() { return $('[data-testid=account-detail-initial-balance-container] > span:nth-child(2)') }

    //Credit card utilization
    get utilizationGridContainer() { return '[data-testid=account-detail-utilization-grid]' }
    get utilizationCardLabel() { return $(`${this.utilizationGridContainer} > span:nth-child(1)`) }
    get utilizationCardPercentage() { return $(`${this.utilizationGridContainer} > span:nth-child(2)`) }
    get utilizationCardCopy() { return $(`${this.utilizationGridContainer} [class*=util-copy-row] > span`) }

    //Credit card yellow banner
    get yellowBannerLabel() { return $('[data-testid=account-detail-message-grid] span[class*=Label]') }
    get yellowBannerText() { return $('[data-testid=account-detail-message-grid] span[class*=Body]') }

    get creditCardContent() {
        return {
            subheaderCopy: 'Here\'s what we have based on your latest credit report.',
            type: {
                label: 'Type',
                title: 'Credit card',
                status: `Status: ${utils.capitalizeString(this.debtObj.card_profile.status)}`
            },
            minPayment: {
                label: 'Minimum payment',
                amount: utils.formatDollarAmount(this.debtObj.statement_summary.minimum_payment_amount)
            },
            balance: {
                balanceLabel: 'Balance',
                balanceAmount: utils.formatDollarAmount(this.debtObj.balance_details.outstanding_balance),
                creditLabel: 'Credit limit',
                creditAmount: utils.formatDollarAmount(this.debtObj.card_profile.credit_limit),
            },
            creditUtilization: {
                label: `Credit card utilization for ${this.debtObj.display_name}`,
                utilization: `${Math.round(this.debtObj.card_profile.credit_utilization)}%`,
                copy: `Your credit card utilization is ${(sharedDashboardData.getCreditCardUtilizationScoreRate(Math.round(this.debtObj.card_profile.credit_utilization))).toLowerCase()}.`
            }
        }
    }

    getGenericTradelineContent(tradelineByType) {
        return {
            type: {
                label: 'Type',
                title: tradelineByType
            },
            monthlyPayment: {
                label: 'Monthly payment',
                amount: utils.formatDollarAmount(this.debtObj.statement_summary.minimum_payment_amount)
            },
            balance: {
                balanceLabel: 'Balance',
                balanceAmount: utils.formatDollarAmount(this.debtObj.balance_details.outstanding_balance),
                creditLabel: 'Initial balance',
                creditAmount: utils.formatDollarAmount(this.debtObj.liability_profile.loan_origination_amount),
            },
            accountDetail: {
                estimatedLabel: 'Estimated remaining',
                estimatedMonths: `${this.debtObj.liability_profile.pending_loan_term_in_months_derived} months`,
                loanTermLabel: 'Loan term',
                loanAmountMonths: `${this.debtObj.liability_profile.loan_term_in_months} months`,
            }
        }
    }

    get yelloBannerContent() {
        return {
            label: 'Credit cards tend to have high interest rates',
            copy: 'Eliminating high-interest debt is a fast way to improve your financial situation.'
        }
    }

    // Methods
    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.balanceLabel.waitForDisplayed()
    }

    async backToOverview() {
        await this.isDisplayed()
        await this.backBtn.click()
        //We are not returning a new overview instance because this page is already instanced
    }

    async verifyCreditCardContent() {
        await this.isDisplayed()
        this.logger.log(`verifyCreditCardContent | Verifying Credit card detail. Expected data: ${JSON.stringify(this.creditCardContent)}`)

        //Validating Account data:
        await this.validateTradelineHeader()
        await this.validateAccountTypeCard(this.creditCardContent.type, true)
        await this.validateMinPaymentCard(this.creditCardContent.minPayment)
        await this.validateBalanceCard(this.creditCardContent.balance, true)
        await this.validateCreditUtilizationcard(this.creditCardContent.creditUtilization)
        await this.validateYelloBannerCard()

        //FAQ
        await this.validateFaqSection()
    }

    async verifyGenericTradelineContent(tradelineByType) {
        await this.isDisplayed()
        this.logger.log(`verifyGenericTradelineContent | Verifying Tradeline detail. Expected data: ${JSON.stringify(this.getGenericTradelineContent)}`)

        //Validating Account data:
        await this.validateAccountTypeCard(this.getGenericTradelineContent(tradelineByType).type, false)
        await this.validateMonthlyPaymentCard(this.getGenericTradelineContent(tradelineByType).monthlyPayment)
        await this.validateBalanceCard(this.getGenericTradelineContent(tradelineByType).balance, false)

        //FAQ
        await this.faqComponent.isNotDisplayed()
    }

    async validateTradelineHeader() {
        await this.isDisplayed()
        await this.title.validateText(this.debtObj.display_name)
        await this.tradelineLast4Digits.validateText(`(x${(this.debtObj.card_profile.credit_card_number_masked).slice(-4)})`)
        await this.subheaderHelper.validateText(this.creditCardContent.subheaderCopy)
    }

    async validateAccountTypeCard(typeContent, isCreditCardTradeline = true) {
        if (isCreditCardTradeline) {
            await this.accountTypeLabel.validateText(typeContent.label)
            await this.accountTypeValue.validateText(typeContent.title)
            await this.accountStatus.validateText(typeContent.status)
        } else {
            await this.genericAccountTypeLabel.validateText(typeContent.label)
            await this.genericAccountTypeValue.validateText(typeContent.title)
        }
    }

    async validateMinPaymentCard(minPaymentData) {
        await this.minPaymentLabel.validateText(minPaymentData.label)
        await this.minPaymentValue.validateText(minPaymentData.amount)
    }

    async validateMonthlyPaymentCard(monthlyPaymentData) {
        await this.monthlyPaymentLabel.validateText(monthlyPaymentData.label)
        await this.monthlyPaymentValue.validateText(monthlyPaymentData.amount)
    }

    async validateBalanceCard(balanceData, isCreditCardTradeline = true) {
        await this.balanceLabel.validateText(balanceData.balanceLabel)
        await this.balanceValue.validateText(balanceData.balanceAmount)
        if (isCreditCardTradeline) {
            await this.creditLimitLabel.validateText(balanceData.creditLabel)
            await this.creditLimitValue.validateText(balanceData.creditAmount)
        } else {
            await this.initialBalanceLabel.validateText(balanceData.creditLabel)
            await this.initialBalanceValue.validateText(balanceData.creditAmount)
        }
    }

    async validateCreditUtilizationcard(utilizationData) {
        await this.utilizationCardLabel.validateText(utilizationData.label)
        await this.utilizationCardPercentage.validateText(utilizationData.utilization)
        await this.utilizationCardCopy.validateText(utilizationData.copy)
    }

    async validateYelloBannerCard() {
        await this.yellowBannerLabel.validateText(this.yelloBannerContent.label)
        await this.yellowBannerText.validateText(this.yelloBannerContent.copy)
    }

    async validateFaqSection() {
        if (utils.isAchieveExecution()) {
            await this.faqComponent.validateFaqContent()
        } else {
            await this.faqComponent.isNotDisplayed()
        }
    }

    async verifyAccordionCookieExists(loanType) {
        await this.isDisplayed()
        let storageItem

        if (utils.isAchieveExecution()) {
            storageItem = await browser.execute(() => {
                // eslint-disable-next-line no-undef
                return window.sessionStorage.getItem('achieve_accordion_type') //Must be hardcoded because storage variable is not reachable from getter
            })
        } else {
            storageItem = await browser.execute(() => {
                // eslint-disable-next-line no-undef
                return window.sessionStorage.getItem('fdr_accordion_type') //Must be hardcoded because storage variable is not reachable from getter
            })
        }

        //Verifying cookie
        await browser.addStep('verifyAccordionCookieExists | Verifying tradeline cookie', storageItem == loanType)
    }
}

module.exports = MXPAccountDetailsPage