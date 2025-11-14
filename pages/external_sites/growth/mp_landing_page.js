/**
 * @author drodriguezFDR
 * @date 07-25-2022
*/
const ErrorPage = require('../../dotcom/error/error_404_page.js')
const achieveData = require('../../../data/dotcom/achieve_data.js')
const utils = require('../../../utils/utils.js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')

class MpLandingPage {

    constructor(amount) {
        this.amount = amount
        this.errorPage = new ErrorPage()
    }

    get headerH1Title() { return $('//h1') }
    get headerH3Title() { return $$('//h3') }
    get firstName() { return $('input[placeholder="First Name"]') }
    get homeLoanPurposeContainer() { return $('//div[contains(@class,"loan_purpose")]') }
    get debtResolveLandingUrl() { return `?brand=achieve&section=achieve_dr&loan_amount=${this.amount}` }
    get debtResolveFormNextButton() { return $('form > button') }
    get personalLoanLandingUrl() { return `?brand=achieve&section=achieve_pl&loan_amount=${this.amount}` }
    get homeEquityLoanLandingUrl() { return `?brand=achieve&section=achieve_hl&loan_amount=${this.amount}` }
    get mpElegibilityTitleContent() { return 'What will you use this money for?' }
    get headerTitle() { return 'Reduce your debt and stress!' }
    get alternativeHeaderTitle() { return 'Let’s get to know you' }
    get loanPurposeDropdown() { return $('div[role="combobox"][aria-label="loan_purpose"]') }
    get loanPurposeOption() { return $('li[role="option"]') }
    get homeOwnerRadioOption() { return $('[data-testid="option0-radio-button"]') }

    async verifyMpLandingPage(flow, verifyForm = true) {
        if (utils.isEphemeral()) {
            await this.errorPage.validateErrorPage()
        } else {
            switch (flow) {
                case achieveData.products.drLoan:
                    await this.verifyUserLandedOnDebtResolveLoanForm(verifyForm)
                    break
                case achieveData.products.helLoan:
                    await this.verifyUserLandedOnHomeEquityLoanForm(verifyForm)
                    break
                case achieveData.products.personalLoan:
                    await this.verifyUserLandedOnPersonalLoansForm(verifyForm)
                    break
                default:
                    throw new Error('Invalid MP flow')
            }
        }
    }

    async verifyUserLandedOnDebtResolveLoanForm(verifyForm = true) {
        if (verifyForm) await this.verifyDrForm()
        await browser.waitUntil(async () => { return (await browser.getUrl()).includes(this.debtResolveLandingUrl) })
    }

    async verifyUserLandedOnHomeEquityLoanForm(verifyForm = true) {
        if (verifyForm) await this.verifyEligibilityForm()
        await browser.waitUntil(async () => { return (await browser.getUrl()).includes(this.homeEquityLoanLandingUrl) })
    }

    async verifyUserLandedOnPersonalLoansForm(verifyForm = true) {
        if (verifyForm) await this.verifyEligibilityForm()
        await browser.waitUntil(async () => { return (await browser.getUrl()).includes(this.personalLoanLandingUrl) })
    }

    async verifyDrForm() {
        await browser.waitForPageToLoad()

        // Pause to account for animation on button to show up
        await browser.pause(1000)

        try {
            await this.loanPurposeDropdown.click()
            await this.loanPurposeOption.waitForDisplayed()
            await this.loanPurposeOption.click()
            await this.homeOwnerRadioOption.click()
            await this.debtResolveFormNextButton.waitForExist({ timeout: 5000 })
            await this.debtResolveFormNextButton.waitForClickable()
            await this.debtResolveFormNextButton.click()
        } catch (e) {
            logger.log(e)
        }

        await this.firstName.waitForExist()
        await this.firstName.waitForDisplayed()
        const headerH1Title = await this.headerH1Title.getText()
        await browser.addStep('Validating header title in MP Flow is correct', headerH1Title === this.headerTitle || headerH1Title === this.alternativeHeaderTitle)
    }

    async verifyEligibilityForm() {
        await browser.waitForPageToLoad()
        await this.homeLoanPurposeContainer.waitForExist()
        await this.homeLoanPurposeContainer.waitForDisplayed()
        await this.headerH3Title[1].validateText(this.mpElegibilityTitleContent)
    }

}

module.exports = MpLandingPage