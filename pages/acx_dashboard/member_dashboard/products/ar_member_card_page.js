/**
 * @author drodriguezFDR
 * @date 10-11-2023
*/

const AchieveBasePage = require('../../../achieve_base_page.js')
const dateformat = require('dateformat')

class ArMemberCardPage extends AchieveBasePage {

    get cardTitle() { return $('[data-testid="resolution-account-card-title"]') }
    get cardCta() { return $('[data-testid="fdr-account-card-button"]') }

    get programDepositLabel() { return $('[data-testid="resolution-draft-amount-account-balance-text"]') }
    get programDepositValue() { return $('[data-testid="resolution-draft-amount-account-balance"]') }
    get draftDateLabel() { return $('[data-testid="resolution-draft-date-account-balance-text"]') }
    get draftDateValue() { return $('[data-testid="resolution-draft-date-account-balance"]') }

    //AR Content
    get arContent() {
        return {
            title: 'Achieve Debt Relief',
            depositLabel: 'program deposit',
            draftLabel: 'Draft date',
            viewDashboardBtn: { text: 'View dashboard', href: '/dashboard/debt-relief' }
        }
    }

    async isDisplayed() {
        await this.cardTitle.waitForExist()
        await this.cardTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.cardTitle.waitForExist({ reverse: true })
    }

    async verifyCardContent(loanInfo) {
        this.logger.log(`AR | verifyCardContent | Verifying AR Card content. LoanInfo: ${JSON.stringify(loanInfo)}`)
        await this.isDisplayed()
        await this.cardTitle.validateText(this.arContent.title)
        await this.cardCta.validateText(this.arContent.viewDashboardBtn.text)
        await this.cardCta.validateHref(this.arContent.viewDashboardBtn.href)
        await this.validateLoanInfo(loanInfo)
    }

    async validateLoanInfo(loanInfo) {
        this.logger.log('AR | validateLoanInfo | Verifying Loan information...')
        this.logger.log('AR | validateLoanInfo | Waiting to get loan information displayed')
        await this.programDepositLabel.waitForDisplayed()
        await this.programDepositLabel.validateText(`${loanInfo.frequency} ${this.arContent.depositLabel}`)
        await this.programDepositValue.validateText(`$${parseInt(loanInfo.programDeposit?.replace(/,/g, ''))?.toLocaleString('en-US')}`)

        if (loanInfo.draftDate !== '') {
            await this.draftDateLabel.validateText(this.arContent.draftLabel)
            await this.draftDateValue.validateText(dateformat(loanInfo.draftDate, 'UTC:mm/dd/yy'))
        } else {
            await this.draftDateLabel.waitForDisplayed({ reverse: true })
            await this.draftDateValue.waitForDisplayed({ reverse: true })

        }

    }

    async goToDashboard() {
        await this.cardCta.click()
        const AchieveResolutionDashboardPage = require('../../../external_sites/ar_dashboard/ar_dashboard_page.js')
        return new AchieveResolutionDashboardPage
    }

}

module.exports = ArMemberCardPage