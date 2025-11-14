const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const defaultLoanReason = 'Credit Card Refinancing'
const defaultLoanData = { isHomeOwner: true, loanAmount: 17000, annualIncome: 120000, coAppAnnualIncome: 0, loanReason: defaultLoanReason }
const stgFdr = { firstname: 'FullSize', lastname: 'PositiveMedicalTradeline', dob: '1954-12-03', phone: '+12562429370', street: '123 Main Street', street2: '', city: 'Tempe', state: 'AZ', zip: '85280' }
const stgFdrAndAhl = { firstname: 'MarkOHLend', lastname: 'Mayerlender', dob: '1951-02-25', phone: '+12562429370', street: '1234 Creekside Ct', street2: '', city: 'Amlin', state: 'OH', zip: '43002' }
const stgFullApp = { firstname: 'QualityOne', lastname: 'Integration', dob: '1956-04-01', phone: '+12562429370', street: '3660 HIGHWAY 267 S', street2: '', city: 'Beebe', state: 'AR', zip: '72012' }
const stgFullApp2 = { ... { firstname: 'MarkJunePrdSeven', lastname: 'Mayerberger', dob: '04/01/1956', phone: '+12562429370', street: '19538 Creekside Ct', street2: '', city: 'Salinas', state: 'CA', zip: '93908' }, ...defaultLoanData }
const irvingPeterson = { ...{ firstname: 'Irving', lastname: 'Peterson', dob: '04/14/1967', phone: '+12562429370', street: '1913 REDWOOD PL', street2: '', city: 'Denton', state: 'TX', zip: '76209' }, ...defaultLoanData }
const markMayerberger = { ...{ firstname: 'Mark', lastname: 'Mayerberger', dob: '02/25/1950', phone: '+12562429370', street: '19538 CREEKSIDE CT', street2: '', city: 'SALINAS', state: 'CA', zip: '93908' }, ...defaultLoanData }
const markHybrid = { ...{ firstname: 'MARK', lastname: 'HYBRID', dob: '02/25/1951', phone: '+12562429370', street: '19538 CREEKSIDE CT', street2: '', city: 'SALINAS', state: 'CA', zip: '93908' }, ...defaultLoanData }
const hybridPositivePA = { ...{ firstname: 'Hybrid', lastname: 'PositiveTradelineStatePA', dob: '12/03/1954', phone: '+12562429370', street: '123 Main Street', street2: '', city: 'Philadelphia', state: 'PA', zip: '19019' }, ...defaultLoanData }
const kennethWhite = { firstname: 'KENNETH', lastname: 'WHITE', dob: '01/10/1948', phone: '+14452649626', street: '330 BROOKLINE AVE', street2: '', city: 'BOSTON', state: 'MA', zip: '02215' }
const qualityOne = { firstname: 'QualityOne', lastname: 'Integration', dob: '04/01/1956', phone: '+12562429370', street: '3660 HIGHWAY 267 S', street2: '', city: 'Beebe', state: 'AR', zip: '72012' }
const bruceMarsh = { firstname: 'Bruce', lastname: 'Marsh', dob: '04/01/1956', phone: '+12562429370', street: '1541 W Dunlap Ave', street2: '', city: 'Phoenix', state: 'AZ', zip: '85021' }
const marySomers = { firstname: 'Mary', lastname: 'Somers', dob: '02/04/1968', phone: '+12562429370', street: '26 PENHURST AVE', street2: '', city: 'DALY CITY', state: 'CA', zip: '94015', ssn: '666-09-9693' }
//ECR
const peterHarris = { firstname: 'Peter', lastname: 'Harris', dob: '12/14/1965', phone: '+14086089775', street: '306 Windmere St', street2: '', city: 'Henderson', state: 'NV', zip: '89074' }
const johnPositive = { firstname: 'John', lastname: 'Positive', dob: '12/03/1954', phone: '+12562429370', street: '123 Main Street', street2: '', city: 'Tempe', state: 'AZ', zip: '85280' }
const johnPositiveTwo = { firstname: 'John', lastname: 'PositiveTwoConditionalTradeline', dob: '12/03/1954', phone: '+12562429370', street: '123 Main Street', street2: '', city: 'Tempe', state: 'AZ', zip: '85280' }

module.exports = {

    getLeads() {
        return this[environmentUtil.getEnvironment()]
    },
    dev: {
        default: { ...stgFullApp, ...{ isHomeOwner: true, hasFdrOffer: true } },
    },
    stg: {
        mainUser: { ...stgFullApp, ...{ isHomeOwner: false, hasFdrOffer: true } },
        fdrOnly: { ...stgFdr, ...{ isHomeOwner: false, hasFdrOffer: true } },
        fdrAndAhl: { ...stgFdrAndAhl, ...{ isHomeOwner: true, hasFdrOffer: true } },
        ahlOnly: { ...stgFdrAndAhl, ...{ isHomeOwner: true, hasFdrOffer: false } },
        fullApp: { ...stgFullApp, ...{ isHomeOwner: true, hasFdrOffer: true } },
        fullApp2: { ...stgFullApp2, ...{ isHomeOwner: true, loanAmount: 17000, annualIncome: 120000, coAppAnnualIncome: 0 } },
        irvingPeterson: irvingPeterson,
        markMayerberger: markMayerberger,
        markHybrid: markHybrid,
        hybridPositiveTradelineStatePA: hybridPositivePA,
        kennethWhite: kennethWhite,
        qualityOne: qualityOne,
        bruceMarsh: bruceMarsh,
        marySomers: marySomers,
        peterHarris: peterHarris,
        johnPositive: johnPositive,
        johnPositiveTwo: johnPositiveTwo,
    },
    prd: {

    }
}