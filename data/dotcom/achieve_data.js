/**
 * @author drodriguezFDR
 */

const utils = require('../../utils/utils')
const { PUBLIC_UTM_SHORTFORM_PL, PUBLIC_UTM_SHORTFORM_WEB, PUBLIC_UTM_SHORTFORM_HL, PUBLIC_UTM_SHORTFORM_DR } = require('../constants/utms')
/**
 * @returns Will return MXP organic utms
 */
function getOrganicUtmsByBrandForMXP() {
    return utils.isAchieveExecution() ? '?utm_media=organic&utm_medium=organic&utm_source=achieve_organic_mxp' : '?utm_media=organic&utm_medium=organic&utm_source=fdr_organic_mxp'
}

function getOrganicUtmsForPublicBySection(sectionShortForm = PUBLIC_UTM_SHORTFORM_WEB) {
    return `?brand=achieve&section=achieve_${sectionShortForm}&utm_medium=organic&utm_media=organic&utm_source=achieve_organic_web`
}

function getOrganicUtmsForLandingBySection(sectionShortForm = PUBLIC_UTM_SHORTFORM_WEB) {
    return `?brand=achieve&section=achieve_${sectionShortForm}&utm_medium=organic&utm_media=organic&utm_source=achieve_organic_${sectionShortForm}`
}

/**
 * @returns Will return Public site organic utms
 */
function getOrganicUtmsForPublic() {
    return {
        webSection: getOrganicUtmsForPublicBySection(),
        drSection: getOrganicUtmsForPublicBySection(PUBLIC_UTM_SHORTFORM_DR),
        plSection: getOrganicUtmsForPublicBySection(PUBLIC_UTM_SHORTFORM_PL),
        hlSection: getOrganicUtmsForPublicBySection(PUBLIC_UTM_SHORTFORM_HL),
        landingDrSection: getOrganicUtmsForLandingBySection(PUBLIC_UTM_SHORTFORM_DR)
    }
}

module.exports = {

    products: {
        drLoan: 'debtResolve',
        helLoan: 'helLoan',
        personalLoan: 'personalLoan'
    },
    experimentalFlags: {
        control: 'control',
        variationA: 'variation_a',
        variationB: 'variation_b',
        variationC: 'variation_c',
        unassigned: 'unassigned',
        none: null,
        devqa: 'devqa'
    },
    campaigns: {
        publicCampaign: '?utm_medium=qa_campaign_medium&utm_media=qa_campaign_media&utm_source=qa_campaign_source',
        publicOrganic: getOrganicUtmsForPublic().webSection,
        publicOrganicDrSection: getOrganicUtmsForPublic().drSection,
        publicOrganicPlSection: getOrganicUtmsForPublic().plSection,
        publicOrganicHlSection: getOrganicUtmsForPublic().hlSection,
        landingOrganicDrSection: getOrganicUtmsForPublic().landingDrSection,
        mxp: '?utm_source=qa_mxp_source&utm_medium=qa_mxp_medium&utm_media=qa_mxp_media&utm_adgroup=qa_mxp_adGroup&utm_term=qa_mxp_term&utm_promo_id=qa_mxp_promoId',
        mxpOrganic: getOrganicUtmsByBrandForMXP(),
        sectionPlSourceWeb: '?brand=achieve&section=achieve_pl&utm_medium=organic&utm_media=organic&utm_source=achieve_organic_web'
    }
}