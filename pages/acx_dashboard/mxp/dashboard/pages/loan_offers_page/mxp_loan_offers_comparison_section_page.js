/**
 * @author drodriguezFDR
 * @date 04-15-2024
*/

const utils = require('../../../../../../utils/utils')
const logger = require('@ffn/automation-core/utils/wdio/logger')
class MXPLoanOffersComparisonSectionPage {

    constructor(pagePath, pageInfo) {
        this.pagePath = pagePath
        this.pageInfo = pageInfo
        this.cardContainerHelper = null //Temp variable just to use generic locators until get data-testid. To use to setup card to validate getCfosCardContainer/getAplCardContainer/getAhlCardContainer
    }

    //Elements
    get comparisonSectionContainer() { return $('div[class*=LoanOffersComparison_cards-row]') }

    //Card Containers
    get cfosCardContainerLocator() { return `//div[contains(@class,"LoanOffersComparison_card_") and contains(.,"${this.getComparisonCardContent().topBlock.cfosTitle}")]` }
    get aplCardContainerLocator() { return `//div[contains(@class,"LoanOffersComparison_card_") and contains(.,"${this.getComparisonCardContent().topBlock.aplTitle}")]` }
    get ahlCardContainerLocator() { return `//div[contains(@class,"LoanOffersComparison_card_") and contains(.,"${this.getComparisonCardContent().topBlock.ahlTitle}")]` }

    //Locators Top block
    get topBlockLocator() { return '//div[contains(@class,"top-block")]' }
    get genericTitle() { return $(`${this.cardContainerHelper}//div[contains(@class,'loan-name-header')]/span`) }
    get genericOverviewLabel() { return $(`${this.cardContainerHelper}${this.topBlockLocator}/span`) }
    get genericAmountLabel() { return $(`${this.cardContainerHelper}${this.topBlockLocator}//div[contains(@class,'LoanOffersComparison_data-pair')]/span[1]`) }
    get genericAmount() { return $(`${this.cardContainerHelper}${this.topBlockLocator}//div[contains(@class,'LoanOffersComparison_data-pair')]/span[2]`) }
    get genericCoverageBox() { return $(`${this.cardContainerHelper}${this.topBlockLocator}//div[contains(@class,'coverage-box')]/span[1]`) }
    get genericGetStarted() { return $(`${this.cardContainerHelper}${this.topBlockLocator}/a`) }
    //Locators Mid block
    get midBlockLocator() { return '//div[contains(@class,"mid-block")]' }
    get genericDetailsLabel() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[1]/span`) }
    get genericMonthlyPaymentLabel() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[2]/span[1]`) }
    get genericInterestRateLabel() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[3]/span[1]`) }
    get genericCostwInterestLabel() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[4]/span[1]`) }
    get genericTermLabel() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[5]/span[1]`) }
    get genericMonthlyPayment() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[2]/span[2]`) }
    get genericInterestRate() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[3]/span[2]`) }
    get genericCostwInterest() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[4]/span[2]`) }
    get genericTerm() { return $(`${this.cardContainerHelper}${this.midBlockLocator}/div[5]/span[2]`) }
    //Locators Bottom block 
    get bottomBlockLocator() { return '//div[contains(@class,"bottom-block")]' }
    get genericHighlightsLabel() { return $(`${this.cardContainerHelper}${this.bottomBlockLocator}/div[1]//span[contains(@class,"ascendLabelLg")]`) }
    get genericHighlightsItems() { return $$(`${this.cardContainerHelper}${this.bottomBlockLocator}//div[contains(@class,"LoanOffersComparison_highlights")]/span[2]`) }
    get genericDiclosuresItem() { return $(`${this.cardContainerHelper}${this.bottomBlockLocator}//a`) }

    get cfosCardContainer() { return $(this.cfosCardContainerLocator) }
    get ahlCardContainer() { return $(this.ahlCardContainerLocator) }
    get aplCardContainer() { return $(this.aplCardContainerLocator) }

    getComparisonCardContent(loanObj) {
        let loanInfo = {
            topBlock: {
                cfosTitle: 'Making Current Payments',
                aplTitle: 'Achieve Personal Loan',
                ahlTitle: 'Achieve Home Equity Loan',
                amount: utils.formatValueToStringCurrency(loanObj?.ceilFormat?.debtAmount || loanObj?.amount),
                cfosCoverage: `Your estimated high-interest debt costs $${loanObj?.cfosCoverage} in interest over time at your current rate of payments.`,
                coverageBox: `${this.getStaticComparisonCardContent().topBlock.achieveCoverage}`,
            },
            midBlock: {
                monthlyPayment: utils.formatValueToStringCurrency(loanObj?.ceilFormat?.monthlyPayment || loanObj?.monthly_payment),
                interestRate: (loanObj?.interestRate || loanObj?.interest_rate) + '%',
                costwInterest: utils.formatValueToStringCurrency(loanObj?.ceilFormat?.estTotalCost || loanObj?.total_cost),
                term: loanObj?.duration || loanObj?.terms,
            },
            bottomBlock: {
                cfosHighLignts: ['n/a'],
                aplHighLignts: ['Consolidate debt and save on interest', 'Easy funding', 'Customize and save with rate discounts'],
                ahlHighLignts: ['Lower monthly payment than personal loans', 'Qualify with a credit score as low as 600', 'Like your current mortgage? Keep it.']
            }
        }

        return loanInfo
    }

    //Content helper
    getStaticComparisonCardContent() {
        return {
            topBlock: {
                title: 'Overview',
                debtAmount: 'Debt Amount',
                loanAmount: 'Loan Amount',
                achieveCoverage: 'of high-interest debt could be covered by this loan',
                cta: 'Get started',
            },
            midBlock: {
                title: 'Details',
                monthlyLabel: 'Monthly Payment',
                interestLabel: 'Interest rate',
                costwInterestLabel: 'Cost w/ interest',
                termLabel: 'Term Length',
            },
            bottomBlock: {
                highlights: 'Highlights',
                disclosures: 'View disclosures'
            }
        }
    }

    // Methods
    async isDisplayed() {
        await this.comparisonSectionContainer.waitForDisplayed({ timeout: 35000 })
    }

    async isDisplayedByLoanCard({ hasAhlOffer = false, hasAplOffer = false }) {
        await this.isDisplayed()
        await this.cfosCardContainer.waitForDisplayed()
        hasAhlOffer ? await this.ahlCardContainer.waitForDisplayed() : await this.ahlCardContainer.waitForDisplayed({ reverse: true })
        hasAplOffer ? await this.aplCardContainer.waitForDisplayed() : await this.aplCardContainer.waitForDisplayed({ reverse: true })
    }

    async verifyComparisonCards(cfosData, loanOffers, { hasAplOffer = true, hasAhlOffer = true }) {

        //Verifying CFOS Payment
        await this.validateCfosCard(cfosData)
        if (hasAplOffer) {
            await this.validateAplCard(loanOffers.apl)
        } else {
            logger.log('verifyComparisonCards | User doesn\'t have APL offer. Verifying APL card is not visible')
            this.cardContainerHelper = this.aplCardContainerLocator
            await this.genericMonthlyPayment.waitForDisplayed({ reverse: true })
        }

        if (hasAhlOffer) {
            await this.validateAhlCard(loanOffers.ahl)
        } else {
            logger.log('verifyComparisonCards | User doesn\'t have AHL offer. Verifying AHL card is not visible')
            this.cardContainerHelper = this.ahlCardContainerLocator
            await this.genericMonthlyPayment.waitForDisplayed({ reverse: true })
        }
    }

    async validateCfosCard(cfosData) {
        logger.log('validateCfosCard | Validating Loan offers comparison section | CFOS card ')
        this.cardContainerHelper = this.cfosCardContainerLocator
        //Top block\
        await this.validateTopBlockLabels(false)
        await this.genericTitle.validateText(this.getComparisonCardContent(cfosData).topBlock.cfosTitle)
        await this.genericAmount.validateText(this.getComparisonCardContent(cfosData).topBlock.amount)
        await this.genericGetStarted.waitForDisplayed({ reverse: true })

        //Mid block
        await this.validateMidBlockLabels()
        await this.genericMonthlyPayment.validateText(this.getComparisonCardContent(cfosData).midBlock.monthlyPayment)
        await this.genericInterestRate.validateText(this.getComparisonCardContent(cfosData).midBlock.interestRate)
        await this.genericCostwInterest.validateText(this.getComparisonCardContent(cfosData).midBlock.costwInterest)
        await this.genericTerm.validateText(this.getComparisonCardContent(cfosData).midBlock.term)

        //Bottom block
        await this.validateBottomBlockLabels(this.getComparisonCardContent(cfosData).bottomBlock.cfosHighLignts)
    }

    async validateAplCard(aplOfferObj) {
        logger.log('validateAplCard | Validating Loan offers comparison section | APL card ')
        this.cardContainerHelper = this.aplCardContainerLocator
        await this.validateAchieveCard(aplOfferObj)

        //Specific to product
        await this.genericTitle.validateText(this.getComparisonCardContent(aplOfferObj).topBlock.aplTitle)

        //Bottom block
        await this.validateBottomBlockLabels(this.getComparisonCardContent(aplOfferObj).bottomBlock.aplHighLignts)

    }

    async validateAhlCard(ahlOfferObj) {
        logger.log('validateAhlCard | Validating Loan offers comparison section | AHL card ')
        this.cardContainerHelper = this.ahlCardContainerLocator
        await this.validateAchieveCard(ahlOfferObj)

        //Specific to product
        await this.genericTitle.validateText(this.getComparisonCardContent(ahlOfferObj).topBlock.ahlTitle)

        //Bottom block
        await this.validateBottomBlockLabels(this.getComparisonCardContent(ahlOfferObj).bottomBlock.ahlHighLignts)
    }

    async validateAchieveCard(loanOfferObj) {
        //Top block
        await this.validateTopBlockLabels(true)
        await this.genericAmount.validateText(this.getComparisonCardContent(loanOfferObj).topBlock.amount)

        //Mid block
        await this.validateMidBlockLabels()
        await this.genericMonthlyPayment.validateText(this.getComparisonCardContent(loanOfferObj).midBlock.monthlyPayment)
        await this.genericInterestRate.validateText(this.getComparisonCardContent(loanOfferObj).midBlock.interestRate)
        await this.genericCostwInterest.validateText(this.getComparisonCardContent(loanOfferObj).midBlock.costwInterest)
        await this.genericTerm.validateText(this.getComparisonCardContent(loanOfferObj).midBlock.term)

        //Bottom block validation is in each product Method
    }

    async validateTopBlockLabels(isAchieveOffer = true) {
        await this.genericOverviewLabel.validateText(this.getStaticComparisonCardContent().topBlock.title)
        if (isAchieveOffer) {
            await this.genericAmountLabel.validateText(this.getStaticComparisonCardContent().topBlock.loanAmount)
        } else {
            await this.genericAmountLabel.validateText(this.getStaticComparisonCardContent().topBlock.debtAmount)
        }
    }

    async validateMidBlockLabels() {
        await this.genericDetailsLabel.validateText(this.getStaticComparisonCardContent().midBlock.title)
        await this.genericMonthlyPaymentLabel.validateText(this.getStaticComparisonCardContent().midBlock.monthlyLabel)
        await this.genericInterestRateLabel.validateText(this.getStaticComparisonCardContent().midBlock.interestLabel)
        await this.genericCostwInterestLabel.validateText(this.getStaticComparisonCardContent().midBlock.costwInterestLabel)
        await this.genericTermLabel.validateText(this.getStaticComparisonCardContent().midBlock.termLabel)

    }

    async validateBottomBlockLabels(highlightsContent) {
        await this.genericHighlightsLabel.validateText(this.getStaticComparisonCardContent().bottomBlock.highlights)
        await this.genericDiclosuresItem.validateText(this.getStaticComparisonCardContent().bottomBlock.disclosures)

        for (const [index, elem] of (await this.genericHighlightsItems).entries()) {
            await elem.validateText(highlightsContent[index])
        }
    }

    async verifyDisclosureLinks() {

    }
}

module.exports = MXPLoanOffersComparisonSectionPage