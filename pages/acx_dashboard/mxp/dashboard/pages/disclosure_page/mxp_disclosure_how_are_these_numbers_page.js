/**
 * @author drodriguezFDR
 * @date 04-04-2024
*/

const utils = require('../../../../../../utils/utils')
const AcxMxpDisclosuresBasePage = require('./mxp_disclosure_base_page')

class MXPHowAreTheseNumbersPage extends AcxMxpDisclosuresBasePage {

    get pagePath() { return `${super.pagePath}/how-are-these-numbers-calculated` }
    get pageInfo() {
        return {
            title: 'Dashboard Overview' + this.titleSuffix
        }
    }

    get contentElements() { return $$('[class*=disclosure-column] div[class*=Grid-direction] > div') }

    //Content
    get unifiedContent() {
        return [
            'How are these numbers calculated?',
            'On your own',
            'All amounts shown as “Current payments” or graphically represented by the “Current” curve are estimates based on information you have provided, information from your credit ' +
            'report and/or information from third parties. Estimates are not for general use and are an approximation and not a guarantee. These estimates are based on assumptions derived ' +
            'from prior experience and publicly available information on interest rates, charges and minimum payment requirements for consumer debt, including the average APR on credit card ' +
            'accounts as reported in the Federal Reserve Board of Governor\'s statistical release on Consumer Credit for the previous quarter and 29.99% for delinquent credit cards. These rates ' +
            'are blended with any other fixed term repayment and high interest loans you may have. Your actual rates, charges, fees and minimum payment requirements may be higher or lower. Actual ' +
            'estimates could also vary based on receipt of military benefits (SCRA and/or MLA).',
            'These estimates assume that there are no additional charges, rebates, refunds, payments or reductions of your debt other than the monthly payment of the estimated current and future ' +
            'total minimum monthly payment. This payment strategy is based on publicly available information about your enrolled accounts and applies the minimum monthly payments as a declining ' +
            'amount month over month as the principal balance is paid down. As you continue to make your minimum monthly payments your monthly savings amount compared to your estimated monthly ' +
            'program amount will decrease.',
            'Any estimation of how long it will take to pay down or off your debts is based on the total estimated number of months it would take for you to pay your debts in full if you pay the estimated ' +
            'current total minimum monthly payment due to your creditors each month.',
            'The total estimated amount you will pay in principal, interest and fees over time is based on the assumption that you will only pay the estimated current total minimum monthly payment due to ' +
            'your creditors each month.'
        ]
    }

    get achieveSectionContent() {
        return [
            'Achieve Resolution',
            'All amounts shown or graphically represented by the “Achieve” curve and the corresponding program terms (estimated monthly deposit, cost, and length) represent the debt resolution option for ' +
            'which you are eligible that provides for the lowest monthly payment.',
            'Resolution is available through our affiliate Achieve Resolution (NMLS ID # 1248929). All estimates for Achieve Resolution\'s services are based on prior results, which will vary depending on ' +
            'your specific enrolled creditors and your individual program terms. Not all Achieve Resolution clients are able to complete their program for various reasons, including their ability to save ' +
            'sufficient funds. Achieve Resolution does not guarantee that your debts will be resolved for a specific amount or percentage or within a specific period of time. Achieve Resolution does not ' +
            'assume your debts, make monthly payments to creditors or provide tax, bankruptcy, accounting or legal advice or credit repair services. Achieve Resolution\'s services are not available in all ' +
            'states, including New Jersey, and their fees may vary from state to state. Please contact a tax professional to discuss potential tax consequences of less than full balance debt resolution. ' +
            'Read and understand all program materials prior to enrollment. The use of Achieve Resolution services will likely adversely affect your creditworthiness, may result in you being subject to ' +
            'collections or being sued by creditors or collectors and may increase the outstanding balances of your enrolled accounts due to the accrual of fees and interest. However, negotiated settlements ' +
            'Achieve Resolution obtained on your behalf resolve the entire account, including all accrued fees and interest. C.P.D. Reg. No. T.S.12-03825'
        ]
    }

    get fdrSectionContent() {
        return [
            'Freedom Debt Relief',
            'All amounts shown or graphically represented by the “Freedom Debt Relief” curve and the corresponding program terms (estimated monthly deposit, cost, and length) represent the debt resolution ' +
            'option for which you are eligible that provides for the lowest monthly payment.',
            'Freedom Debt Relief is available through our affiliate Freedom Debt Relief (NMLS ID # 1248929). All estimates for Freedom Debt Relief\'s services are based on prior results, which will vary ' +
            'depending on your specific enrolled creditors and your individual program terms. Not all Freedom Debt Relief clients are able to complete their program for various reasons, including their ' +
            'ability to save sufficient funds. Freedom Debt Relief does not guarantee that your debts will be resolved for a specific amount or percentage or within a specific period of time. Freedom Debt ' +
            'Relief does not assume your debts, make monthly payments to creditors or provide tax, bankruptcy, accounting or legal advice or credit repair services. Freedom Debt Relief\'s services are not ' +
            'available in all states, including New Jersey, and their fees may vary from state to state. Please contact a tax professional to discuss potential tax consequences of less than full balance debt ' +
            'resolution. Read and understand all program materials prior to enrollment. The use of Freedom Debt Relief services will likely adversely affect your creditworthiness, may result in you being ' +
            'subject to collections or being sued by creditors or collectors and may increase the outstanding balances of your enrolled accounts due to the accrual of fees and interest. However, negotiated ' +
            'settlements Freedom Debt Relief obtained on your behalf resolve the entire account, including all accrued fees and interest. C.P.D. Reg. No. T.S.12-03825'
        ]

    }

    // Disclosure Methods
    async isDisplayed() {
        await this.title.waitForDisplayed({ timeout: 5000 })
        await browser.waitForUrl(this.pagePath)
    }

    async goBack() {
        await this.backBtn.waitForClickable()
        await this.backBtn.click()
    }

    async validateContent() {
        await this.isDisplayed()
        this.logger.log('validateContent | Validating How are these numbers content')
        for (let [index, elem] of (await this.contentElements).entries()) {
            if (index < this.unifiedContent.length) {
                await elem.validateText(this.unifiedContent[index])
            } else {
                index = index - this.unifiedContent.length //Substracting previous content length so index will match with brand Content Section Array
                if (utils.isAchieveExecution()) {
                    this.logger.log('validateContent | Validating How are these numbers content | Verifying Achieve content')
                    await elem.validateText(this.achieveSectionContent[index])
                } else {
                    this.logger.log('validateContent | Validating How are these numbers content | Verifying FDR content')
                    await elem.validateText(this.fdrSectionContent[index])
                }
            }
        }
    }

}

module.exports = MXPHowAreTheseNumbersPage