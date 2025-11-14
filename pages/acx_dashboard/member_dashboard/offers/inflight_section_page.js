/**
 * @author drodriguezFDR
 * @date 12-07-2022
*/

const achieveData = require('../../../../data/dotcom/achieve_data.js')
const AchieveHelLoans = require('../../../external_sites/achieve_loans/portal/achieveloans_portal_additional_info_page.js')
const ArDexBasePage = require('../../../external_sites/dex/ar_dex_basepage.js')
const MpExperimentalPage = require('../../../external_sites/growth/mp_experimental_page.js')

class InFlightSectionPage {

    get inflightTitle() { return $('[data-testid="active-app-title"]') }
    get inflightSubtitle() { return $('[data-testid="active-app-subtitle"]') }
    get inflightCta() { return $('[data-testid="active-app-btn"]') }

    getOfferContainer() { return '[data-testid="offers-container"]' }
    get offerContainer() { return $(`${this.getOfferContainer()}`) }
    get noMatchForAchieveOffer() { return $(`${this.getOfferContainer()} > div > p`) }
    //FDR Offer
    get fdrOfferTitle() { return $('[data-testid="fdr-offers"]') }
    get fdrOfferDescription() { return $('//div[@data-testid="offers-container"]//p[contains(.,"Resolve your debt")]') } //Request data-testid.
    get fdrOfferExplore() { return $('[data-testid="fdr-get-started"]') }

    //NO OFFER
    get noOfferTitle() { return $('[data-testid="redirect-screen-title"]') }
    get noOfferSubtitle() { return $('[data-testid="redirect-screen-subtitle"]') }
    get noOfferExploreBtn() { return $('[data-testid="redirect-screen-button"]') }

    //NO OFFERS
    get noOffersContent() {
        return {
            title: 'Explore options in just a few, easy steps.',
            subtitle: 'You may have several options to choose from, so check them out now!',
            btnText: 'Explore My Options'
        }
    }

    //AR Content
    get arContent() {
        return {
            title: 'You have a Debt Resolution application in progress',
            subtitle: 'Resolve your debt with a single monthly payment that could free up your cash flow without a loan or good credit.',
            btnText: 'Continue Application'
        }
    }
    //APL Content
    get aplContent() {
        return {
            title: 'You have a Personal Loan application in progress',
            subtitle: 'The right loan in under 15 minutes. Personalized through live support, more term options, and real discounts.',
            btnText: 'Call (833) 435-2020'
        }
    }
    //AHL Content
    get helContent() {
        return {
            title: 'You have a Home Equity Loan application in progress',
            subtitle: 'Lower rates than most personal loans mean lower monthly payments. No refi required.',
            btnText: 'Continue Application'
        }
    }

    async verifyNoOffersCardIsDisplayed() {
        await this.noOfferTitle.waitForDisplayed()
    }

    async verifyNoOffersCardIsNotDisplayed() {
        await this.noOfferTitle.waitForDisplayed({ reverse: true })
    }

    async isNotDisplayed() {
        await this.inflightTitle.waitForDisplayed({ reverse: true })
        await this.noOfferTitle.waitForDisplayed({ reverse: true })
    }

    async verifyInFlightCardContent(loanType) {
        await this.inflightTitle.waitForExist()
        await this.inflightTitle.waitForDisplayed()

        switch (loanType) {
            case achieveData.products.helLoan:
                await this.verifyCardContent(this.helContent)
                return await this.verifyContinueApplication(loanType)
            case achieveData.products.personalLoan:
                await this.verifyCardContent(this.aplContent)
                break
            case achieveData.products.drLoan:
                await this.verifyCardContent(this.arContent)
                return await this.verifyContinueApplication(loanType)
            default:
                throw new Error('verifyInFlightCardContent | Invalid loan')
        }
    }

    async verifyCardContent(cardContent) {
        await this.inflightTitle.validateText(cardContent.title)
        await this.inflightSubtitle.validateText(cardContent.subtitle)
        await this.inflightCta.validateText(cardContent.btnText)
    }

    async verifyContinueApplication(loanType) {
        switch (loanType) {
            case achieveData.products.helLoan:
                await this.inflightCta.click()
                return new AchieveHelLoans()
            case achieveData.products.drLoan:
                await this.inflightCta.click()
                return new ArDexBasePage()
            default:
                throw new Error('verifyContinueApplication | Invalid loan')
        }
    }

    async goToExploreYourOptions() {
        await this.noOfferExploreBtn.waitForExist()
        await this.noOfferExploreBtn.waitForDisplayed()
        await this.noOfferExploreBtn.click()
        return new MpExperimentalPage()
    }

    //NO OFFERS / NO ACHIEVE OFFERS
    async noMatchForAchieveOffers() {
        await this.noMatchForAchieveOffer.validateText(this.drContent.uniqueOffer)
    }

    async verifyNoOffersView() {
        await this.noOfferTitle.validateText(this.noOffersContent.title)
        await this.noOfferSubtitle.validateText(this.noOffersContent.subtitle)
        await this.noOfferExploreBtn.validateText(this.noOffersContent.btnText)
    }

}

module.exports = InFlightSectionPage