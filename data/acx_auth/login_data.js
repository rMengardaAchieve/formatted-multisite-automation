const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const globalPass1 = 'Authpassword1'
const globalPass2 = 'Testpass1!'
//const globalPass3Ar = 'FDRD@shboard1'
const globalPassGood = 'Password@01'
const strongPass = 'ACX+D@shb0ard$'
const { loanTypes } = require('../acx_dashboard/achieve/dashboard_data.js')

module.exports = {
    getUsers() {
        return this[environmentUtil.getEnvironment()]
    },
    dev: {
        globalPass1: globalPass1,
        globalPass2: globalPass2,
        users: {
            mfaSecureStepUser: '',
            mfaContent: '',
            mfaLoginSms: { email: '', phone: '' },
            resetEmail: 'acx_signin_dev_reset1@ljnoft7r.mailosaur.net',
            resetEmailForContent: 'acx_signin_dev_reset2@ljnoft7r.mailosaur.net',
            resetEmailForContent2: '',
            resetEmailForSetPass: 'acx_signin_dev_reset3@ljnoft7r.mailosaur.net',
            resetEmailForExpiredLink: 'acx_signin_dev_reset4@ljnoft7r.mailosaur.net',
            resetEmailForContentValidation: { email: 'acx_signin_dev_reset6@ljnoft7r.mailosaur.net', firstname: 'QualityOne' },
            resetEmailForContentValidation2: { email: 'acx_signin_dev_reset7@ljnoft7r.mailosaur.net', firstname: 'QualityOne' },
            emailSentForContentValidation: '',
            createPasswordForValidation1: 'acx_dev_create_pass_validation1@ljnoft7r.mailosaur.net'
        },
        inFlightUsers: {
            noOffers: {
                passwordlessUser: 'acx_dev_user_without_offer3@ljnoft7r.mailosaur.net'
            },
            apl: {
                passwordlessEmail: 'acx_apl_otp_dev_1@ljnoft7r.mailosaur.net',
                passwordlessEmailForSilent: { email: 'acx_apl_otp_dev_2@ljnoft7r.mailosaur.net', ct: 'f0ce489b51794d13c4f380c56eca45b6:f6360e2bd15420b53d8af08ceafb62ee2f038b77b77902632af4ece40f892151d9dad5bced09b8ca8b0f359e8deca090576b6ceae7a8f91ee18aa05518acceb0' },
                passwordlessEmailForSurvey: 'acx_dev_ssrtest_003_2@ljnoft7r.mailosaur.net',
                passwordlessEmailForTracking: 'acx_apl_otp_dev_3@ljnoft7r.mailosaur.net',
            },
            ahl: {
                userEmail: 'achieve_dev_ahl1@ljnoft7r.mailosaur.net', //with password
                passwordlessEmail: 'achieve_dev_ahl2@ljnoft7r.mailosaur.net',
                passwordlessEmail2: { email: 'acx_dev_passwordless_ahl1@ljnoft7r.mailosaur.net', ct: '2cf0aa04486e20414d569377b1d1bc0c:7f314889683390cb1cdecf2d08b6527de0526cb38146360329f0b411fde5b96e597e0e8c62f316d20a9544a8771c2d7185c30afdf90a79267f3ebc48aad22e48' },
                passwordlessEmailForSurvey: 'acx_dev_passwordless_ahl2@ljnoft7r.mailosaur.net',
                passwordlessEmailForSilentLogin: 'acx_dev_passwordless_ahl3@ljnoft7r.mailosaur.net'
            },
            ar: {
                passwordlessEmailWithDCEnrollment: '',
            }
        },
        memberUsers: {
            users: {
                changePassEmail: 'acx_dev_change_pass1@iv7xx0n6.mailosaur.net'
            },
            ahl: {
                userWithInflight: { email: 'acx_ahl_dev1@yh23ziac.mailosaur.net', firstname: 'QualityOne' },
            },
            apl: {
                user: { email: 'acx_dev_apl_member1@iv7xx0n6.mailosaur.net', pass: globalPass1, firstname: 'QualityOne' },
                userWithInflight: { email: '', firstname: '' },
                userForSilentLogin: { email: '', pass: globalPass1, firstname: 'QualityOne', ct: '' }
            }
        }
    },
    stg: {
        globalPass1: globalPass1,
        globalPass2: globalPass2,
        users: {
            mfaSecureStepUser: 'fplusqa1672164453196@wv9wfmqx.mailosaur.net',
            mfaContent: 'fplusqa1672164879291@wv9wfmqx.mailosaur.net',
            mfaLoginSms: { email: 'fplusqa1672165057573@wv9wfmqx.mailosaur.net', phone: '+12562897123' },
            resetEmail: 'dex_test_timestamp_1701913381390_drfp4@ljnoft7r.mailosaur.net',
            resetEmailForContent: 'acx_signin_stg_reset2@ljnoft7r.mailosaur.net',
            resetEmailForContent2: 'acx_signin_stg_reset5@ljnoft7r.mailosaur.net',
            resetEmailForSetPass: 'acx_signin_stg_reset3@ljnoft7r.mailosaur.net',
            resetEmailForExpiredLink: 'acx_signin_stg_reset4@ljnoft7r.mailosaur.net',
            resetEmailForContentValidation: { email: 'acx_signin_stg_reset3@ljnoft7r.mailosaur.net', firstname: 'QualityOne' }, //User not found
            resetEmailForContentValidation2: { email: 'acx_signin_stg_reset5@ljnoft7r.mailosaur.net', firstname: 'Jessica' },
            emailSentForContentValidation: 'acx_signin_stg_reset6@ljnoft7r.mailosaur.net',
            createPasswordForValidation1: 'acx_stg_create_pass_validation1@ljnoft7r.mailosaur.net'
        },
        inFlightUsers: {
            noOffers: {
                passwordlessUser: 'acx_stg_user_without_offer3@ljnoft7r.mailosaur.net',
                moloUser1: { email: 'central-cross_mp1@ljnoft7r.mailosaur.net', pass: globalPass1 },
                goodAppUserWithoutOffer: { email: 'akhot+jessica7@bills.com', pass: globalPassGood }
            },
            apl: {
                passwordlessEmail: 'acx_automation_cdnwy@ljnoft7r.mailosaur.net',
                passwordlessEmail2: 'acx_qa_stg_apl_inflight000l@ljnoft7r.mailosaur.net',
                passwordlessEmail3: { email: 'acx_qa_stg_apl_inflight0002@ljnoft7r.mailosaur.net', loanType: loanTypes.apl.apl },
                passwordlessEmailForSilent: { email: 'acx_stg_passwordless_apl2@ljnoft7r.mailosaur.net', ct: '09cb7436ccffe98ec0411456:6645995d3f679b90ef765ab1911c1f917d9f921171d38d936f159a4de94fc5f6c13a8d142683d03c91a15b6926a06e44d3ae7ea9e6177f30c6cae3cc:8098cefd9683f20f6b1e0bf879823eb3' },
                passwordlessEmailForSurvey: 'acx_stg_apl001_qa@ljnoft7r.mailosaur.net',
                passwordlessEmailForTracking: 'acx_stg_apl002_qa@ljnoft7r.mailosaur.net',
            },
            ahl: {
                userEmail: 'achieve_stg_hel1@iv7xx0n6.mailosaur.net', //With password
                passwordlessEmail: 'base-built@ljnoft7r.mailosaur.net',
                passwordlessEmail2: { email: 'ahl_stg_test1_inflight1@ljnoft7r.mailosaur.net', ct: '69a48caf7a44e52fc3abcf3d:c2a7352553f93ae7c389f6587158c06d61cf2041c83cad8753e169a0acf8c720f0325987b57f156160f2d57af6436fa818acbfeb9c8642c0b009:9defe846f8c4894128e44558fcce9e10' },
                passwordlessEmail3: { email: 'acx_qa_stg_ahl_inflight0001@ljnoft7r.mailosaur.net', loanType: loanTypes.ahl.ahl },
                passwordlessEmailForSurvey: 'acx_stg_ahl001_qatest@ljnoft7r.mailosaur.net',
                passwordlessEmailForSilentLogin: 'sent-discussion@ljnoft7r.mailosaur.net'
            },
            ar: {
                passwordlessEmailWithDCEnrollment: 'plastic-duty2@ljnoft7r.mailosaur.net',
                inflight1: { email: 'acx_qa_ar_stg_inflight001@ljnoft7r.mailosaur.net' },
                inflight2: { email: 'acx_qa_ar_stg_inflight002@ljnoft7r.mailosaur.net', loanType: loanTypes.ar.ar }
            },
            otherApps: {
                goodUserWithOffer: { email: 'akhot+mark40@bills.com', pass: globalPassGood }
            }
        },
        memberUsers: {
            users: {
                changePassEmail: 'fplusqa1672164671691@ljnoft7r.mailosaur.net'
            },
            ahl: {
                user: { email: 'acx_ahl_passwordless_t2@yh23ziac.mailosaur.net', firstname: 'QualityOne', pass: globalPass1 },
                userWithInflight: { email: 'acx_ahl_passwordless_t2@yh23ziac.mailosaur.net', firstname: 'QualityOne', loanType: loanTypes.ahl.ahl }
            },
            apl: {
                user: { email: 'fplusqa1669330626559@wv9wfmqx.mailosaur.net', pass: globalPass1, firstname: 'Peggy', loanType: loanTypes.apl.fplus },
                userWithInflight: { email: 'fplusqa1669330626559@wv9wfmqx.mailosaur.net', firstname: 'Peggy', loanType: loanTypes.apl.fplus },
                userForSilentLogin: { email: 'acx_stg_password_apl2@iv7xx0n6.mailosaur.net', pass: globalPass1, firstname: 'QualityOne', ct: 'eafc2d99a00ed7505eabee19:4e260c897260c91ef21382613940f8a67b8871bde5d698177b1cf0d26036052e1466341497babf13747ee759086e9e5cd312cc7d54aa6999:9fde6195a7a2c08544191b2e99be169d' },
            },
            ar: {
                userWithoutSettlement: { email: 'mp-3714a@ljnoft7r.mailosaur.net', pass: globalPass1, loanType: loanTypes.ar.ar },
                userWithSettlement: { email: 'acx_automation_achieve_rjrlrz_sl8dh@ljnoft7r.mailosaur.net', pass: globalPass1, loanType: loanTypes.ar.ar }
            }
        }
    },
    prd: {
        globalPass1: globalPass1,
        globalPass2: globalPass2,
        users: {
            mfaSecureStepUser: '',
            mfaContent: '',
            mfaLoginSms: { email: '', phone: '' },
            resetEmail: 'achieve_prd_reset_pass1@ljnoft7r.mailosaur.net',
            resetEmailForContent: '',
            resetEmailForSetPass: '',
            resetEmailForExpiredLink: '',
            resetEmailForContentValidation: { email: '', firstname: '' },
            resetEmailForContentValidation2: { email: '', firstname: '' }
        },
        inFlightUsers: {
            apl: {
                passwordlessEmail: 'achieve_prd_apl1@ljnoft7r.mailosaur.net',
                passwordlessEmailForSilent: '',
            },
            ahl: {
                userEmail: 'achieve_prd_hel1@ljnoft7r.mailosaur.net',
                passwordlessEmail: 'achieve_prd_hel3@ljnoft7r.mailosaur.net',
            },
        },
        memberUsers: {
            users: {
                changePassEmail: 'window-roll@ljnoft7r.mailosaur.net'
            },
            ahl: {
                user: { email: 'brettdalbert+01.25.2023.3@gmail.com', firstname: 'Marisol', pass: strongPass }
            },
            apl: {
                user: { email: 'cd-dev-1@freedomfinancialnetwork.com', pass: 'Authpassword1*', firstname: 'DUMMY' },
                userWithInflight: { email: '', firstname: '' }
            },
            ar: {
                userWithoutSettlement: { email: 'concerned-land@iv7xx0n6.mailosaur.net', pass: 'FDRD@shboard11' }
            }
        }
    }
}