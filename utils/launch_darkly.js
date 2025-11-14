/**
 * @author drodriguezFDR
 * @date 08-25-2022
*/

const utils = require('./utils.js')
const darklyPages = [
    'press', 'careers', 'licenses', 'member', 'learn',
    'contact', 'molo', 'employee',
    'partner', 'good', 'debtConsolidation', 'dti', 'accelerationLoan', 'dat', 'debtFitQuiz',
    'financialGlossary', 'helocCalculator'
]
const ldFlags = {
    dev: {
        pressPage: true,
        careersPage: true,
        licensesPage: true,
        memberPage: true,
        learnPage: true,
        contactPage: true,
        moloPage: true,
        employeePage: true,
        partnerPage: true,
        goodPage: true,
        debtConsolidationPage: true,
        dtiPage: true,
        accelerationLoanPage: true,
        datPage: true,
        debtFitQuiz: true,
        financialGlossaryPage: true,
        helocCalculatorPage: true
    },
    stg: {
        pressPage: true,
        careersPage: true,
        licensesPage: true,
        memberPage: true,
        learnPage: true,
        contactPage: true,
        moloPage: true,
        employeePage: true,
        partnerPage: true,
        goodPage: true,
        debtConsolidationPage: true,
        dtiPage: true,
        accelerationLoanPage: true,
        datPage: true,
        debtFitQuiz: true,
        financialGlossaryPage: true,
        helocCalculatorPage: true
    },
    prd: {
        pressPage: true,
        careersPage: true,
        licensesPage: true,
        memberPage: true,
        learnPage: true,
        contactPage: true,
        moloPage: true,
        employeePage: true,
        partnerPage: true,
        goodPage: true,
        debtConsolidationPage: true,
        dtiPage: true,
        accelerationLoanPage: true,
        datPage: true,
        debtFitQuiz: true,
        financialGlossaryPage: true,
        helocCalculatorPage: true
    }

}

module.exports = {

    isSectionEnabled(page) {
        page = page.substring(page.lastIndexOf('/') + 1)
        if (darklyPages.includes(`${page}`)) {
            return ldFlags[utils.getEnvConfig()][`${page}Page`]
        } else {
            return false
        }
    }

}