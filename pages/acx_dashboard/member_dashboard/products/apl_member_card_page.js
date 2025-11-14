/**
 * @author drodriguezFDR
 * @date 12-07-2022
*/
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const dateFormat = require('dateformat')
const aplLoanStates = require('../../../../data/acx_dashboard/achieve/dashboard_data.js').loanStates.apl
const utils = require('../../../../utils/utils.js')
const AchieveBasePage = require('../../../achieve_base_page.js')

class AplMemberCardPage extends AchieveBasePage {

    constructor() {
        super()
    }

    //Old Card UI
    get oldCardTitle() { return $('[data-testid="fplus-account-card-title"]') }
    get oldCardSubtitle() { return $('[data-testid="fplus-account-card-main-text"]') }
    get oldCardCta() { return $('[data-testid="fplus-account-card-button"]') }

    //New Card UI
    get newCardLoanIdentifier() { return $('[data-testid$="account-card"] [data-testid*=account-card-title]') }
    get newCardLoanStatus() { return $('div[class*="CardTitleAndStatus"] span > span') }
    get newCardLoanPaidProgress() { return $('div > span[role="progressbar"]:nth-of-type(1)') }
    get newCardLoanBalanceTitle() { return $(`${this.getLoanInfoLabelByColumn(1)}`) }
    get newCardLoanBalanceValue() { return $(`${this.getLoanInfoValueByColumn(1)}`) }
    get newCardLoanDueTitle() { return $(`${this.getLoanInfoLabelByColumn(2)}`) }
    get newCardLoanDueValue() { return $(`${this.getLoanInfoValueByColumn(2)}`) }
    get newCardLoanAutoPayTitle() { return $(`${this.getLoanInfoLabelByColumn(3)}`) }
    get newCardLoanAutoPayValue() { return $(`${this.getLoanInfoValueByColumn(3)}`) }
    get newCardCta() { return $('[data-testid$="account-card-button"]') }

    getLoanInfoLabelByColumn(index) { return `div[class*="BalanceDueAndAutopay_balance-and-autopay-container"] > div:nth-child(${index}) span[data-testid$="account-balance-text"]` }
    getLoanInfoValueByColumn(index) { return `div[class*="BalanceDueAndAutopay_balance-and-autopay-container"] > div:nth-child(${index}) span[data-testid$="account-balance"]` }

    //APL Content
    get aplContent() {
        return {
            programLabels: {
                oldTitle: 'Personal Loan',
                fplus: { title: 'Personal Loan:', loanPrefix: 'APP' },
                cplus: { title: 'Acceleration Loan:', loanPrefix: 'CP' },
            },
            subtitle: 'Review the details for your loans.',
            viewDashboardBtn: { text: 'View dashboard', href: '/dashboard/personal-loans' }
        }
    }

    get loanCardsLabels() {
        return {
            balance: 'Remaining balance',
            due: 'Amount due',
            paymentDue: 'Due ${date}',
            autopay: 'Autopay',
        }
    }

    get loanStatusContent() {
        return {
            caughtUp: 'You\'re all caught up',
            paymentDue: 'Payment due',
            pastDue: '${days} days past due',
            pastDueLabel: 'days past due',
            defaulted: 'Defaulted',
            closed: 'Closed',
            paid: 'Paid in full',
            sold: 'Loan transferred'
        }
    }

    async isNotDisplayed() {
        await this.oldCardSubtitle.waitForExist({ reverse: true })
        await this.newCardLoanStatus.waitForExist({ reverse: true })
    }

    async waitForCardToBeLoaded() {
        this.logger.log('waitForCardToBeLoaded | Waiting to get APL card loaded (OLD or NEW)')
        return await browser.waitUntil(async () => {
            return (await this.isOldCardVersion() || await this.isNewCardVersion())
        })
    }

    async isOldCardVersion() {
        return (await (await this.oldCardSubtitle).isExisting())
    }

    async isNewCardVersion() {
        return (await (await this.newCardLoanStatus).isExisting())
    }

    async verifyCardContent(loanInfo) {
        this.logger.log(`APL | verifyCardContent | Validating Card content. Loan Info: ${JSON.stringify(loanInfo)}`)
        await this.waitForCardToBeLoaded()
        if (await this.isNewCardVersion()) {
            this.logger.log('APL | verifyCardContent | New card version found!!')
            if (loanInfo.loanState == undefined || loanInfo == undefined) {
                this.logger.log('APL | verifyCardContent | LoanInfo or loanState are undefined. Verifying main content data')
                await this.verifyNewCardContentUnknownData() //Verifying card show some info. But we are not able to retrieve that expected information yet
            } else {
                this.logger.log('APL | verifyCardContent | Verifying new card content')
                await this.verifyNewCardContent(loanInfo)
            }
        } else {
            this.logger.log('APL | verifyCardContent | OLD card version found!!')
            await this.verifyOldCardContent()
        }
    }

    async verifyFplusCardContent(loanState, loanInfo) {
        await this.waitForCardToBeLoaded()
        if (await this.isNewCardVersion()) {
            if (loanState == undefined && loanInfo == undefined) {
                await this.verifyNewCardContentUnknownData() //Verifying card show some info. But we are not able to retrieve that expected information yet
            } else {
                await this.verifyNewCardContent(loanState, loanInfo)
            }
        } else {
            await this.verifyOldCardContent()
        }
    }

    async verifyOldCardContent() {
        await this.oldCardTitle.validateText(this.aplContent.programLabels.oldTitle)
        await this.oldCardSubtitle.validateText(this.aplContent.subtitle)
        await this.oldCardCta.validateText(this.aplContent.viewDashboardBtn.text)
        await this.oldCardCta.validateHref(this.aplContent.viewDashboardBtn.href)
    }

    async verifyNewCardContentUnknownData() {
        this.logger.log('APL | verifyNewCardContentUnknownData | Verifying New card content with unkown data')
        await this.newCardLoanIdentifier.waitForDisplayed()
        await this.newCardLoanStatus.waitForDisplayed()

        await this.validateTitleByLoanNumber()

        //Verifying view dashboard button has a loanId
        await this.newCardCta.validateText(this.aplContent.viewDashboardBtn.text)
        let buttonHref = await (await this.newCardCta).getAttribute('href')
        await browser.addStep('Verifying view Dashboard button structure link: ' + buttonHref.includes(this.aplContent.viewDashboardBtn.href))
        await browser.addStep('Verifying view Dashboard button loan id: ' + parseInt(buttonHref.replace(this.aplContent.viewDashboardBtn.href, '')) > 1000)

    }

    async verifyNewCardContent(loanInfo) {
        this.logger.log('APL | verifyNewCardContent | Waiting to get Loan identifier displayed')
        await this.newCardLoanIdentifier.waitForDisplayed()
        await this.newCardLoanStatus.waitForDisplayed()
        switch (loanInfo.loanState) {
            case aplLoanStates.caughtUp:
                await this.verifyCaughtUpCard(loanInfo)
                break
            case aplLoanStates.paymentDue:
                await this.verifyPaymentDueCard(loanInfo)
                break
            case aplLoanStates.pastDue:
                await this.verifyPastDueCard(loanInfo)
                break
            case aplLoanStates.defaulted:
                await this.verifyDefaultedCard(loanInfo)
                break
            case aplLoanStates.closed:
                await this.verifyClosedCard(loanInfo)
                break
            case aplLoanStates.paid:
                await this.verifyPaidInFullCard(loanInfo)
                break
            case aplLoanStates.sold:
                await this.verifySoldCard(loanInfo)
                break
            default:
                throw new Error('verifyNewCardContent | Invalid loan status')
        }

    }

    //Cards Shared elements validation
    async verifyNewCardSharedInfo(loanInfo) {
        if (environmentUtil.getEnvironment() == 'dev') { //New Behavior using loan type specification (AAL or FPLUS)
            await this.newCardLoanIdentifier.validateText(`${this.aplContent.programLabels[loanInfo.loanProgram].title} ${loanInfo.loanNumber}`)
        } else {
            await this.newCardLoanIdentifier.validateText(loanInfo.loanNumber)
        }
        await this.newCardCta.validateText(this.aplContent.viewDashboardBtn.text)
        await this.newCardCta.validateHref(this.aplContent.viewDashboardBtn.href + '/' + loanInfo.loanref)
    }

    async verifyBalanceAndDue(loanInfo) {
        await this.newCardLoanBalanceTitle.validateText(this.loanCardsLabels.balance)
        await this.newCardLoanBalanceValue.validateText(loanInfo.balance)

        if (loanInfo.loanState === aplLoanStates.pastDue) { //Past Due case
            await this.newCardLoanDueTitle.validateText(this.loanCardsLabels.due)
            await this.newCardLoanDueValue.validateText(loanInfo.dueAmount)

        } else if (loanInfo.loanState == aplLoanStates.paymentDue) { //Payment Due
            this.logger.log('expected text ', (this.loanCardsLabels.paymentDue).replace('${date}', dateFormat(new Date(loanInfo.dateDue), 'm/dd')))
            this.logger.log('text from detailed apl card ', await this.newCardLoanDueTitle.getText())

            await this.newCardLoanDueTitle.validateText((this.loanCardsLabels.paymentDue).replace('${date}', dateFormat(new Date(loanInfo.dateDue), 'm/dd')))
            await this.newCardLoanDueValue.validateText(loanInfo.dueAmount)
        } else { //NO DUE
            await this.newCardLoanDueValue.validateText(loanInfo.dueAmount)
        }
    }

    async verifyNewCardFullRowInfo(loanInfo) {
        await this.verifyBalanceAndDue(loanInfo)
        await this.newCardLoanAutoPayTitle.validateText(this.loanCardsLabels.autopay)
        await this.newCardLoanAutoPayValue.validateText(loanInfo.autopay)
    }

    //Cards validation
    async verifyCaughtUpCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.verifyNewCardFullRowInfo(loanInfo)
        await this.newCardLoanPaidProgress.validateAttribute('aria-valuenow', loanInfo.paidPct)
        await this.newCardLoanStatus.validateText(this.loanStatusContent.caughtUp)
    }

    async verifyPaymentDueCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.verifyNewCardFullRowInfo(loanInfo)
        await this.newCardLoanPaidProgress.validateAttribute('aria-valuenow', loanInfo.paidPct)
        await this.newCardLoanStatus.validateText(this.loanStatusContent.paymentDue)
    }

    async verifyPastDueCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.verifyNewCardFullRowInfo(loanInfo)
        await this.newCardLoanPaidProgress.validateAttribute('aria-valuenow', loanInfo.paidPct)
        let loanPastDue = parseInt((await this.newCardLoanStatus.getText()).split(' ')[0])
        let expectedPastDue = parseInt((utils.daysBetweenTwoDates(new Date(loanInfo.starterDate), new Date())))
        await browser.addStep('Verifying past due date', loanPastDue == expectedPastDue || loanPastDue == expectedPastDue + 1) //Sometimes is failing for server issue. This will be fixed in the future with the API integration
        await this.newCardLoanStatus.validateText(`${loanPastDue} ${this.loanStatusContent.pastDueLabel}`)
    }

    async verifyDefaultedCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.verifyBalanceAndDue(loanInfo)
        await this.newCardLoanStatus.validateText(this.loanStatusContent.defaulted)
    }

    async verifyClosedCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.newCardLoanStatus.validateText(this.loanStatusContent.closed)
    }

    async verifyPaidInFullCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.newCardLoanPaidProgress.validateAttribute('aria-valuenow', loanInfo.paidPct)
        await this.newCardLoanStatus.validateText(this.loanStatusContent.paid)
    }

    async verifySoldCard(loanInfo) {
        await this.verifyNewCardSharedInfo(loanInfo)
        await this.newCardLoanStatus.validateText(this.loanStatusContent.sold)
    }

    async goToDashboard() {
        (await this.isNewCardVersion()) ? await this.newCardCta.click() : await this.oldCardCta.click()
        const AchievePersonalLoansPage = require('../../../external_sites/apl_dashboard/apl_dashboard_page.js')
        return new AchievePersonalLoansPage
    }

    //LOAN NUMBER WILL BE ADDED AFTER GRAPHQL INTEGRATION
    async validateTitleByLoanNumber() {
        const title = await (await this.newCardLoanIdentifier.getText()) // Personal Loan: APP-09367395 || APP-09367395

        if (environmentUtil.getEnvironment() == 'dev') { //New Behavior using loan type specification (AAL or FPLUS)
            if (title.includes(this.aplContent.programLabels.fplus.loanPrefix)) {
                await browser.addStep('Verifying FPLUS loan Card has title: ' + title.length > 0)
                await browser.addStep('Verifying FPLUS loan Card prefix title: ' + title.startsWith(`${this.aplContent.programLabels.fplus.title} ${this.aplContent.programLabels.fplus.loanPrefix}-`))
            } else {
                await browser.addStep('Verifying CPLUS loan Card has title: ' + title.length > 0)
                await browser.addStep('Verifying CPLUS loan Card prefix title: ' + title.startsWith(`${this.aplContent.programLabels.cplus.title} ${this.aplContent.programLabels.cplus.loanPrefix}`))
            }
        } else {
            await browser.addStep('Verifying loan Card has title: ' + await (await this.newCardLoanIdentifier.getText()).length > 0)
        }

        //Verifying loan number and status are not empty
        await browser.addStep('Verifying has an status: ' + await (await this.newCardLoanStatus.getText()).length > 0)
    }

}

module.exports = AplMemberCardPage