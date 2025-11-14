/**
 * @author drodriguezFDR
 * @date 12-04-2023
*/
const { products: { personalLoan, helLoan, drLoan } } = require('../../../../data/dotcom/achieve_data.js')
const AcxMemberDashboardBasePage = require('../acx_member_dashboard_base_page.js')
const ProspectSectionPage = require('../components/prospect_section_page.js')
const InFlightSectionPage = require('./inflight_section_page.js')
const { overviewApiInfo } = require('../../../../data/acx_dashboard/achieve/dashboard_api_data.js')
const { loanTypes } = require('../../../../data/acx_dashboard/achieve/dashboard_data.js')

class DashboardOffersPage extends AcxMemberDashboardBasePage {

    get pagePath() { return `${super.pagePath}/offers` }

    constructor(email) {
        super(email)
        this.prospectSection = new ProspectSectionPage()
        this.inflightSection = new InFlightSectionPage()
    }

    async verifyNoOffersCardIsDisplayed() {
        await this.inflightSection.verifyNoOffersCardIsDisplayed()
    }

    async isNotDisplayed() {
        await this.prospectSection.noOfferTitle.waitForDisplayed({ reverse: true })
        await this.inflightSection.inflightTitle.waitForDisplayed({ reverse: true })
        await browser.addStep('Validating offers page is not displayed', !(await browser.getUrl()).includes(this.pagePath))
    }

    //ACHIEVE PERSONAL LOAN (APL)
    async verifyAplInflightCard() {
        await this.inflightSection.verifyInFlightCardContent(personalLoan)
    }

    async acceptAPLOffer() {
        return await this.prospectSection.acceptAPLOffer()
    }

    //ACHIEVE HOME LOANS (AHL)
    async verifyHelInflightCard() {
        return await this.inflightSection.verifyInFlightCardContent(helLoan)
    }

    async verifyArInflightCard() {
        return await this.inflightSection.verifyInFlightCardContent(drLoan)
    }

    async acceptAHLOffer() {
        return await this.prospectSection.acceptAHLOffer()
    }

    //ACHIEVE RESOLUTION (AR)
    async acceptAROffer() {
        return await this.prospectSection.acceptAROffer()
    }

    async verifyAROfferForDCEnrollment() {
        await this.prospectSection.verifyAROfferWithDCEnrollmentTransfer()
    }

    //Prospect view
    async verifyNoOfferView() {
        await this.inflightSection.verifyNoOffersView()
        return await this.inflightSection.goToExploreYourOptions()
    }

    async getProductType(loanType) {
        if (loanType == loanTypes.ahl.ahl) {
            return loanTypes.ahl.lendage
        } else {
            return loanTypes.ar.fdr
        }
    }

    async verifyUserInformationOnNextJSData(loanType) {
        await this.verifySsrInfoInOffers(loanType)
    }

    async verifySsrInfoInOffers(loanType) {
        let userInfo = (await this.getLoansInformation()).overviewApi['active_applications']
        let expectedProduct = overviewApiInfo.offers[loanType]

        if (loanType == loanTypes.ahl.ahl || loanType == loanTypes.ar.ar) {
            expectedProduct = JSON.parse(JSON.stringify(expectedProduct).replace(/\${productType}/g, await this.getProductType(loanType)))
            expectedProduct.link = expectedProduct.link + (userInfo[0].link).split('?')[1]
        }

        this.logger.log('verifySsrInfoInOffers | Comparing objects')
        this.logger.log(JSON.stringify(userInfo))
        this.logger.log(JSON.stringify(expectedProduct))

        //Verifying BE info
        let found = userInfo.find(obj => JSON.stringify(obj) == JSON.stringify(expectedProduct))
        await browser.addStep(`verifySsrInfoInOffers | Verifying ${loanType} exists on SSR-Active_Applications object`, found !== undefined)

    }

    async doConsentIfNeeded() {
        await this.prospectSection.doConsentIfNeeded()
    }

}

module.exports = DashboardOffersPage