/**
 * @author drodriguezFDR
 * @date 04-18-24
 */

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const globalPass1 = 'Authpassword1'
const genericPhone = '4452649626'
const verifyGenericUser = { email: 'acx_stg_mxp_mock006@ljnoft7r.mailosaur.net', phone: genericPhone, dob: '1950-02-05' }
const verifyGenericUser2 = { email: 'acx_stg_mxp_mock007@ljnoft7r.mailosaur.net', phone: genericPhone, dob: '1950-02-06' }
const genericPersonalInfo = {
    address: {
        street1: '123 FAKE STREET',
        street2: '',
        city: 'SALINAS',
        state: 'CA',
        zip: '12345'
    },
    ssn: '666123456'
}

const genericKBAUserData = { email: 'acx_stg_kba_mock001@ljnoft7r.mailosaur.net', phone: genericPhone, dob: '1970-02-02', ...genericPersonalInfo, firstname: 'MOCK', lastname: 'ADDITIONAL' }
//const strongPass = 'ACX+D@shb0ard$'

module.exports = {
    getUsers() {
        return this[environmentUtil.getEnvironment()]
    },
    getSpinwheelKBAProfile() {
        return {
            personalInfo: {
                firstname: 'THOMAS',
                lastname: 'DEVOS',
                phone: '2562429370',
                dob: '09061957',
                ssn: '666023511',
                address: {
                    street1: '1206 BEAR CREEK RD APT 110',
                    street2: '',
                    city: 'TUSCALOOSA',
                    state: 'AL',
                    zip: '35405'
                }
            },
            kba: ['GEMB/JC PENNEY', 'FINANCIAL PLUS CREDIT UNION', 'VERIDIAN CREDIT UNION']
        }
    },
    dev: {
        globalPass1: globalPass1,
        users: {
        }
    },
    stg: {
        globalPass1: globalPass1,
        errorCases: {
            initProfile400UserNotFound: { email: 'diego_mxp_mock003@ljnoft7r.mailosaur.net', phone: genericPhone, dob: '1990-12-13' },
            initProfile429: { email: 'learn-mouth1@ljnoft7r.mailosaur.net', phone: genericPhone, dob: '1990-12-11' },
            initProfile500InternalError: { email: 'diego_mxp_mock002@ljnoft7r.mailosaur.net', phone: genericPhone, dob: '1990-12-12' },
            verify409AlreadyConnected: { ...verifyGenericUser, ...{ otp: '409000' } },
            verify400NoPendingConnection: { ...verifyGenericUser, ...{ otp: '400000' } },
            verify400BadRequest: { ...verifyGenericUser, ...{ otp: '400001' } },
            verify429TooManyRequests: { ...verifyGenericUser2, ...{ otp: '429000' } },
            verify500InternalError: { ...verifyGenericUser2, ...{ otp: '500000' } },
        },
        creditScoreAndUtilization: {
            csFairAndccUtilizationFair: { email: 'acx_stg_mxp_datamock001@ljnoft7r.mailosaur.net' },
            csLowerOutOfRangeAndccUtilizationPoor: { email: 'acx_stg_mxp_datamock002@ljnoft7r.mailosaur.net' },
            csPoorAndccUtilizationGreat: { email: 'acx_stg_mxp_datamock003@ljnoft7r.mailosaur.net' },
            csVeryGoodAndccUtilizationGood: { email: 'acx_stg_mxp_datamock004@ljnoft7r.mailosaur.net' },
            csExcellentAndccUtilizationGreat: { email: 'acx_stg_mxp_datamock005@ljnoft7r.mailosaur.net' },
            csTopOutOfRangeAndccUtilizationPoor: { email: 'acx_stg_mxp_datamock006@ljnoft7r.mailosaur.net' }
        },
        kba: {
            errorCases: {
                verify400UseKBA: { ...verifyGenericUser, ...{ otp: '333400' } },
                verify409UseKBA: { ...verifyGenericUser, ...{ otp: '333409' } },
            },
            additionalInfo: {
                additionalInfo400GenericError: { ...genericKBAUserData, ssn: '400121001' },
                additionalInfo400QuestionsExpiredError: { ...genericKBAUserData, ssn: '400121002' },
                additionalInfo400BadRequestError: { ...genericKBAUserData, ssn: '666123400' },
                additionalInfo409Error: { ...genericKBAUserData, ssn: '666123409' },
                additionalInfo429Error: { ...genericKBAUserData, ssn: '666123429' },
                additionalInfo500Error: { ...genericKBAUserData, ssn: '666123500' }
            }
        },
        other: {
            emptySections: { email: 'acx_stg_mxp_datamock007@ljnoft7r.mailosaur.net' }
        }
    },
    prd: {
        globalPass1: globalPass1,
        users: {
            mfaSecureStepUser: '',
        }
    }
}