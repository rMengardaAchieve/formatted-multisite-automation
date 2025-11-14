const utils = require('../../utils/utils')
const { DTI_GOOD, DTI_FAIR, DTI_HIGH } = require('../constants/mxp_constants')

module.exports = {
    flags: {
        surveyFlgOn: '?ld_qa=on',
        surveyFlgOff: '?ld_qa=off',
    },

    getCreditCardUtilizationScoreRate(score) {
        if (score <= 9) {
            return 'Great'
        } else if (score >= 10 && score <= 30) {
            return 'Good'
        } else if (score >= 31 && score <= 60) {
            return 'Fair'
        } else {
            return 'Poor'
        }
    },
    getCreditScoreRate(creditScore) {
        if (creditScore >= 300 && creditScore <= 579) {
            return 'Poor'
        } else if (creditScore >= 580 && creditScore <= 669) {
            return 'Fair'
        } else if (creditScore >= 670 && creditScore <= 739) {
            return 'Good'
        } else if (creditScore >= 740 && creditScore <= 799) {
            return 'Very Good'
        } else if (creditScore >= 800 && creditScore <= 850) {
            return 'Excellent'
        } else {
            return 'Out of range'
        }
    },

    getBrandDisclosureGlossary() {
        if (utils.isAchieveExecution()) {
            return {
                longTitle: 'Achieve Resolution',
                shortTitle: 'Resolution',
                brand: 'Achieve'
            }
        } else {
            return {
                longTitle: 'Freedom Debt Relief',
                shortTitle: 'Debt Relief',
                brand: 'Freedom'
            }
        }
    },

    getTradelinesData() {
        return {
            byClass: {
                creditCard: 'creditCards',
                personalLoan: 'personalLoans',
                miscLoan: 'miscLoans',
                autoLoan: 'autoLoans',
                studenLoan: 'studentLoans',
                mortgage: 'homeLoans',
            },
            byTitle: {
                creditCard: 'Credit cards',
                personalLoan: 'Personal loans',
                miscLoan: 'Other',
                autoLoan: 'Auto loans',
                studenLoan: 'Student loans',
                mortgage: 'Mortgage',
                bnpl: 'Buy Now Pay Later',
            },
            byId: {
                creditCard: 'credit_card_id',
                personalLoan: 'personal_loan_id', //BNPL use same id
                miscLoan: 'miscellaneous_liability_id',
                autoLoan: 'auto_loan_id',
                studenLoan: 'student_loan_id',
                mortgage: 'home_loan_id',
            },
            byType: {
                creditCard: 'Credit card',
                personalLoan: 'Personal loan',
                miscLoan: 'Other',
                autoLoan: 'Auto loan',
                studenLoan: 'Student loan',
                mortgage: 'Home loan'
            }
        }
    },

    getDtiDescriptionByPercentage(dtiPercentage) {
        if (dtiPercentage >= 0 && dtiPercentage <= 35) {
            return DTI_GOOD
        } else if (dtiPercentage >= 36 && dtiPercentage <= 49) {
            return DTI_FAIR
        } else if (dtiPercentage >= 50 && dtiPercentage <= 100) {
            return DTI_HIGH
        } else {
            throw new Error('getDtiDescriptionByPercentage | Out of range')
        }
    }

}