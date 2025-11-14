/**
 * @author drodriguezFDR
 * @date 04-10-2023
*/

const AchieveHomeLoansHomePage = require('../../../external_sites/achieve_loans/achieveloans_hp_page.js')

class AhlMemberCardPage {

    get cardTitle() { return $('[data-testid="lendage-account-card-title"]') }
    get cardSubtitle() { return $('[data-testid="lendage-account-card-main-text"]') }
    get cardCta() { return $('[data-testid="lendage-account-card-button"]') }

    get leaveModalContinueBtn() { return $('div[role=presentation] .MuiDialogActions-spacing > button:nth-of-type(2)') }

    //APL Content
    get aplContent() {
        return {
            title: 'Home Equity Loan',
            subtitle: 'Review the details for your loans.',
            viewDashboardBtn: { text: 'View dashboard' }
        }
    }

    async isDisplayed() {
        await this.cardTitle.waitForExist()
        await this.cardTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.cardTitle.waitForExist({ reverse: true })
    }

    async verifyCardContent() {
        await this.cardTitle.validateText(this.aplContent.title)
        await this.cardSubtitle.validateText(this.aplContent.subtitle)
        await this.cardCta.validateText(this.aplContent.viewDashboardBtn.text)
    }

    async goToDashboard() {
        await this.cardCta.click()
        await this.leaveModalContinueBtn.waitForExist()
        await this.leaveModalContinueBtn.waitForClickable()
        await this.leaveModalContinueBtn.click()
        await browser.switchToWindow((await browser.getWindowHandles())[1])
        return new AchieveHomeLoansHomePage
    }

}

module.exports = AhlMemberCardPage