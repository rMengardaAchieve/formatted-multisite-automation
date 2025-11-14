/**
 * @author drodriguezFDR
 * @date 04-08-24
 */

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const utils = require('../../../../utils/utils.js')
const dbOffers = require('./mxp_db_data.js').getDbData()
const globalPass1 = 'Authpassword1'
const strongPass = 'ACX+D@shb0ard$'
function getOffersByBrand({ ar = null, apl = null, ahl = null, fdr = null } = {}) {
    if (utils.isAchieveExecution()) {
        return { arOfferObj: ar, aplOfferObj: apl, ahlOfferObj: ahl }
    } else {
        return { arOfferObj: fdr }
    }
}

module.exports = {
    getUsers() {
        return this[environmentUtil.getEnvironment()]
    },
    dev: {
        globalPass1: globalPass1,
        users: {
        }
    },
    stg: {
        globalPass1: globalPass1,
        users: {
            onbardingUserInCreateProfile: { email: 'acx_stg_mxp_onboarding_user001@ljnoft7r.mailosaur.net' },
            onbardingUserInVerifyProfile: { email: 'acx_stg_mxp_onboarding_user002@ljnoft7r.mailosaur.net' },
            onbardingUserInConfirmProfile: { email: 'acx_stg_mxp_onboarding_user003@ljnoft7r.mailosaur.net' },
            arOfferWithExpiredOffer: { email: 'acx_stg_mxp_user001@iv7xx0n6.mailosaur.net' },
            arOfferWithBothRejectedOffers: { email: 'block-did2@yh23ziac.mailosaur.net', firstname: 'Fullsize', offers: getOffersByBrand(dbOffers.arOfferWithBothRejectedOffers) },
            cfosOnlyWithAllOffersRejected: { email: 'acx_stg_mxp_user005@iv7xx0n6.mailosaur.net', firstname: 'Melissa', pass: globalPass1 },
            userWithAllOffers: { email: 'acx_stg_mxp_user002@iv7xx0n6.mailosaur.net', offers: getOffersByBrand(dbOffers.userWithAllOffers) },
            arOfferWithLowerCfosMonthlyPayment: { email: 'user_with_ar_and_cfos_lower_payment@ljnoft7r.mailosaur.net', offers: getOffersByBrand(dbOffers.arOfferWithLowerCfosMonthlyPayment) },
            userWithBNPL: { email: 'acx_automation_cxsrwf_6629v@ljnoft7r.mailosaur.net', firstname: 'Diego' },
            userForLoanCheckoutCase: { email: 'acx_stg_mxp_user003@iv7xx0n6.mailosaur.net' },
            acxAPLUserPreMxp: { email: 'member-alphabet@yh23ziac.mailosaur.net' },
            acxARUserPreMxp: { email: 'suddenly-composed@yh23ziac.mailosaur.net' },
            dti: {
                high: {
                    dtiWithArOffer: { email: 'acx_automation_dti_high_with_offer@ljnoft7r.mailosaur.net' },
                    dtiWithoutArOffer: { email: 'acx_automation_dti_high_without_ar_offer@ljnoft7r.mailosaur.net' },
                    dtiWithExpiredArOffer: { email: 'acx_automation_dti_high_with_expired_ar_offer@ljnoft7r.mailosaur.net' }
                },
                fair: {
                    dtiWithArOffer: { email: 'acx_automation_dti_fair_with_offer@ljnoft7r.mailosaur.net' },
                    dtiWithoutArOffer: { email: 'acx_automation_dti_fair_without_ar_offer@ljnoft7r.mailosaur.net' },
                    dtiWithExpiredArOffer: { email: 'acx_automation_dti_fair_with_expired_ar_offer@ljnoft7r.mailosaur.net' }
                },
                good: {
                    dtiWithArOffer: { email: 'acx_automation_dti_good_with_offer@ljnoft7r.mailosaur.net' },
                    dtiWithoutArOffer: { email: 'acx_automation_dti_good_without_ar_offer@ljnoft7r.mailosaur.net' },
                    dtiWithExpiredArOffer: { email: 'acx_automation_dti_good_with_expired_ar_offer@ljnoft7r.mailosaur.net' }
                },
                unknownDti: 'acx_automation_dti_unknown@ljnoft7r.mailosaur.net'
            }
        }
    },
    prd: {
        globalPass1: globalPass1,
        users: {
            mfaSecureStepUser: '',
            userWithAllOffers: { email: '', offers: '' }, //Not user get but user key must exist for prod env
            cfosOnlyWithAllOffersRejected: { email: `acx_${utils.getBrandConfig()}_mxp_prd01@ljnoft7r.mailosaur.net`, firstname: '', pass: strongPass },
        }
    }
}