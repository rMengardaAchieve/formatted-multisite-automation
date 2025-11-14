/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const AchieveMxpBasePage = require('../acx_mxp_base_page.js')
const ChangePassModalPage = require('../../shared_components/change_pass_modal.js')
const HeaderSectionPage = require('../../shared_components/header_page.js')
const FooterSectionPage = require('../../shared_components/footer_page.js')
const mxpDataGetter = require('../../../../data/acx_dashboard/achieve/mxp/mxp_spinwheel_data_getter')
const getAuthenticationUserDataAPI = require('../../../../utils/apis/hub/authentication_api')
class AcxMxpDashboardBasePage extends AchieveMxpBasePage {

    get pagePath() { return `${super.pagePath}/overview` }

    constructor(email) {
        super(email)
        this.email = email
        this.userSpinwheelData = null
        this.userCfosData = null

        //Sections
        this.headerSection = new HeaderSectionPage(this.siteInfo)
        this.footerSection = new FooterSectionPage(this.siteInfo)

        //Shared Components
        this.changePasswordModal = new ChangePassModalPage(email, this.siteInfo)
    }

    async setCreditAndLoanInfo({ profileId = null, arOfferObj = null, aplOfferObj = null, ahlOfferObj = null } = {}) {
        //Setting userProfileId if missed
        if (profileId == null && this.email != null && this.email != undefined) {
            profileId = await getAuthenticationUserDataAPI.getPrimaryProfileIdFromUser(this.email)
        }

        this.userSpinwheelData = await mxpDataGetter.getFormattedDataFromSpinwheel(profileId)
        if (arOfferObj != null) {
            this.userCfosDataBasedAR = await mxpDataGetter.getCfosFormattedDataUsingHighInterest(profileId, arOfferObj.amount)
            this.arLoanData = await mxpDataGetter.getAROfferFormattedData(arOfferObj)
        }
        this.userCfosDataBasedSpinwheel = await mxpDataGetter.getCfosFormattedDataUsingHighInterest(profileId, this.userSpinwheelData.userCreditInfo.highInterestDebt)

        if (aplOfferObj !== null) {
            this.aplLoanData = await mxpDataGetter.getPersonalizedOfferFormattedData(aplOfferObj, this.userSpinwheelData.userCreditInfo.roundedHighInterestDebt)
        }
        if (ahlOfferObj !== null) {
            this.ahlLoanData = await mxpDataGetter.getPersonalizedOfferFormattedData(ahlOfferObj, this.userSpinwheelData.userCreditInfo.roundedHighInterestDebt)
        }
    }

    getCreditAndLoanInfo() {
        let infoObj = {
            spinwheelData: this.userSpinwheelData,
            cfosDataBasedAR: this.userCfosDataBasedAR,
            cfosDataBasedSpinwheel: this.userCfosDataBasedSpinwheel,
            loanOffers: {
                ar: this.arLoanData,
                apl: this.aplLoanData,
                ahl: this.ahlLoanData,

            }
        }
        this.logger.log(`getCreditAndLoanInfo | ${JSON.stringify(infoObj)}`)

        return infoObj
    }

}

module.exports = AcxMxpDashboardBasePage