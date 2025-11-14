/**
 * @author drodriguezFDR
 * @date 10-24-2023
*/

const achieveData = require('../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const AHLPortalAdditionalInfoPage = require('../../../external_sites/achieve_loans/portal/achieveloans_portal_additional_info_page.js')
const ArDexBasePage = require('../../../external_sites/dex/ar_dex_basepage.js')

class ProspectSectionPage {

    getOfferContainer() { return '[data-testid="offers-container"]' }
    get offerContainer() { return $(`${this.getOfferContainer()}`) }
    get noMatchForAchieveOffer() { return $(`${this.getOfferContainer()} > div > p`) }

    //APL Offer
    get aplOfferTitle() { return $('[data-testid="fplus-offers"]') }
    get aplOfferDescription() { return $('//div[@data-testid="offers-container"]//p[contains(.,"Resolve your debt")]') } //Request data-testid.
    get aplOfferCta() { return $('[data-testid="fplus-get-started"]') }

    //AHL Offer
    get ahlOfferTitle() { return $('[data-testid="lendage-offers"]') }
    get ahlOfferCta() { return $('[data-testid="lendage-get-started"]') }

    //AR Offer
    get arOfferTitle() { return $('[data-testid="fdr-offers"]') }
    get arOfferDescription() { return $('//div[@data-testid="offers-container"]//p[contains(.,"Resolve your debt")]') } //Request data-testid.
    get arOfferCta() { return $('[data-testid="fdr-get-started"]') }

    //NO OFFER
    get noOfferTitle() { return $('[data-testid="redirect-screen-title"]') }
    get noOfferSubtitle() { return $('[data-testid="redirect-screen-subtitle"]') }
    get noOfferExploreBtn() { return $('[data-testid="redirect-screen-button"]') }

    //Consent
    get checkboxIcon() { return $('[aria-label="Checkbox consent"]') }
    get consentCheck() { return $('[data-testid="CheckBoxOutlineBlankIcon"]') }
    get consentBtn() { return $('[data-testid="submit-button"]') }

    //AR Offers
    get arContent() {
        return {
            title: 'Debt Resolution',
            subtitle: 'Resolve your debt with a single monthly payment that could free up your cash flow without a loan or good credit.',
            btnText: 'Explore',
            uniqueOffer: 'While we\'re unable to match you with a loan, you\'re a good fit for debt resolution to reduce your debt.'
        }
    }
    //AR Offer with DC_Enrollment type
    get arContentDcEnrollment() {
        return {
            title: 'Debt Resolution',
            subtitle: 'Resolve your debt with a single monthly payment that could free up your cash flow without a loan or good credit.',
            btnText: '(833) 435-2027',
            href: 'tel:833-435-2027',
        }
    }

    async verifyAROfferWithDCEnrollmentTransfer() {
        await this.arOfferTitle.waitForDisplayed()
        await this.arOfferTitle.validateText(this.arContentDcEnrollment.title)
        await this.arOfferDescription.validateText(this.arContentDcEnrollment.subtitle)
        await this.arOfferCta.validateText(this.arContentDcEnrollment.btnText)
        await this.arOfferCta.validateText(this.arContentDcEnrollment.btnText)
        await this.arOfferCta.validateHref(this.arContentDcEnrollment.href)
    }

    async acceptAHLOffer() {
        await this.ahlOfferTitle.waitForDisplayed()
        await this.ahlOfferCta.waitForClickable()
        await this.ahlOfferCta.click()
        return new AHLPortalAdditionalInfoPage()
    }

    async acceptAROffer() {
        await this.arOfferTitle.waitForDisplayed()
        await this.arOfferCta.waitForClickable()
        await this.arOfferCta.click()
        return new ArDexBasePage()
    }

    async acceptAPLOffer() {
        await this.aplOfferTitle.waitForDisplayed()
        await this.aplOfferCta.waitForClickable()
        await this.aplOfferCta.click()
        return new ArDexBasePage()
    }

    async verifyOfferCardContent(loanType) {
        await this.offerContainer.waitForExist()
        await this.offerContainer.waitForDisplayed()

        switch (loanType) {
            case achieveData.products.drLoan:
                await this.verifyFdrOfferToExplore(this.arContent)
                break
            default:
                throw new Error('verifyOfferCardContent | Invalid loan')
        }
    }

    async verifyFdrOfferToExplore(cardContent) {
        await this.fdrOfferTitle.validateText(cardContent.title)
        await this.fdrOfferDescription.validateText(cardContent.subtitle)
        await this.fdrOfferExplore.validateText(cardContent.btnText)
    }

    async doConsentIfNeeded() {
        if (await this.consentCheck.isDisplayed()) {
            logger.log('doConsentIfNeeded | Consent is visible. Exploring offers again')
            await this.checkboxIcon.jsClick()
            await this.consentBtn.click()
        } else {
            logger.log('doConsentIfNeeded | Consent is not visible.')
        }
    }

}

module.exports = ProspectSectionPage