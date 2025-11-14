/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const utils = require('../../../../../../utils/utils')
const AcxMxpBasePage = require('../../mxp_overview_base_page')

class DebtOverviewSectionPage extends AcxMxpBasePage {

    // Selectors
    get title() { return $('[class*=DebtOverview_header] > span') }
    get totalDebtTitle() { return $('[class*=DebtOverview_header] > div > span:nth-child(1)') }
    get highInterestDebtTab() { return $('[class*=MuiTabs-root] [aria-controls=simple-tabpanel-0]') }
    get otherDebtTab() { return $('[class*=MuiTabs-root] [aria-controls=simple-tabpanel-1]') }

    //Filter by Debt Type
    getTitleLoanByDebtType(debtType) {
        return $(`[data-testid="${debtType}-detail-container"] [data-testid="debt-title"]`)
    }

    getTotalLoan(debtType) {
        return $(`[data-testid="${debtType}-detail-container"] [data-testid="debt-total-loans"]`)
    }

    getAmountLoan(debtType) {
        return $(`[data-testid="${debtType}-detail-container"] [data-testid="debt-total-debt"]`)
    }

    //Filter by Title
    getTitleLoanByTitle(loanTitle) {
        return $(`${this.getContainerByTitleLocator(loanTitle)}//*[@data-testid="accordion-title"]`)
    }

    getTotalLoansByTitle(loanTitle) {
        return $(`${this.getContainerByTitleLocator(loanTitle)}//*[@data-testid="accordion-total-tradelines"]`)
    }

    getAmountLoanByTitle(loanTitle) {
        return $(`${this.getContainerByTitleLocator(loanTitle)}//*[@data-testid="accordion-amount"]`)
    }

    getContainerByTitleLocator(title) { return `//div[@data-testid="accordion-toggle" and contains(.,"${title}")]` }

    get totalTitle() { return $('[data-testid="debt-overview-total-container"] > span:nth-child(1)') }
    get totalAmount() { return $('[data-testid="debt-overview-total-container"] > span:nth-child(2)') }
    get sectionFooterCopy() { return $('[data-testid="debt-overview-footer-copy"]') }

    // Text
    get sectionContent() {
        return {
            title: 'Debt Overview',
            totalDebtCopy: 'Total debt',
            totalLabel: 'Total',
            footerText: 'A detailed look at your debts from your last credit report. Balances are estimates and may be outdated.',
            creditCardTitle: 'Credit cards',
            personalTitle: 'Personal loans',
            autoLoanTitle: 'Auto loans',
            studentLoanTitle: 'Student loans',
            homeLoanTitle: 'Mortgage',
            miscTitle: 'Other'
        }
    }

    get debtTypes() {
        return {
            creditCard: 'Credit-cards',
            personalLoan: 'Personal-loans',
            autoLoan: 'Auto-loans',
            studentLoan: 'Student-loans',
            mortgage: 'Mortgage',
            other: 'Other'
        }
    }

    async isDisplayed() {
        await this.title.waitForDisplayed()
    }

    async validateSection(openedDebtDataTotal) {
        this.logger.log(`validateSection | Validating Overview section: ${openedDebtDataTotal}`)
        await this.isDisplayed()
        await this.title.validateText(this.sectionContent.title)
        await this.totalDebtTitle.validateText(this.sectionContent.totalDebtCopy)

        //Verifying High-Interest debt
        await this.validateGenericRow(this.sectionContent.creditCardTitle, openedDebtDataTotal.totalCreditCards, this.sectionContent.creditCardTitle)
        await this.validateGenericRow(this.sectionContent.personalTitle, openedDebtDataTotal.totalPersonalLoans, this.sectionContent.personalTitle)
        await this.validateGenericRow(this.sectionContent.miscTitle, openedDebtDataTotal.totalMiscLoans, this.sectionContent.miscTitle)

        //Verifying Other debt
        await this.validateGenericRow(this.sectionContent.autoLoanTitle, openedDebtDataTotal.totalAutoLoans, this.sectionContent.autoLoanTitle, false)
        await this.validateGenericRow(this.sectionContent.homeLoanTitle, openedDebtDataTotal.totalHomeLoans, this.sectionContent.homeLoanTitle, false)
        await this.validateGenericRow(this.sectionContent.studentLoanTitle, openedDebtDataTotal.totalStudentLoans, this.sectionContent.studentLoanTitle, false)
    }

    async validateGenericRow(loanTitle, dataObj, expectedTitle, isHighInterest = true) {
        this.logger.log(`validateGenericRow | Validating data for "${loanTitle}"`)
        isHighInterest ? await this.highInterestDebtTab.click() : await this.otherDebtTab.click()

        await this.getTitleLoanByTitle(loanTitle).validateText(expectedTitle)
        await this.getTotalLoansByTitle(loanTitle).validateText(`x${dataObj.quantity}`)
        await this.getAmountLoanByTitle(loanTitle).validateText(utils.formatDollarAmount(dataObj.amount))
    }

}

module.exports = DebtOverviewSectionPage