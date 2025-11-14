/**
 * @author drodriguezFDR
 * @date 04-08-24
 */

const logger = require('@ffn/automation-core/utils/wdio/logger')
const spinwheelApi = require('../../../../utils/apis/hub/spinwheel_api.js')
const cfosApi = require('../../../../utils/apis/mxp/cfos_api.js.js')
const utils = require('../../../../utils/utils.js')

module.exports = {

    async getSpinwheelApiData(profileId) {
        return await spinwheelApi.getSpinwheelProfileData(profileId)
    },

    async getCfosApiData(profileId, highInterestDebt) {
        return await cfosApi.getCfosData(profileId, highInterestDebt)
    },

    async getFormattedDataFromSpinwheel(profileId) {
        let spinwheelDataResponse = (await this.getSpinwheelApiData(profileId)).user.data
        let formattedData = {
            overviewData: this.retrieveOverviewData(spinwheelDataResponse),
            userCreditInfo: this.retrieveFormattedSpinwheelDataData(spinwheelDataResponse)
        }

        return formattedData
    },

    async getCfosFormattedDataUsingHighInterest(profileId, highInterestDebt) {
        const cfosResponse = await this.getCfosApiData(profileId, Math.round(highInterestDebt))
        let formattedData = this.retrieveLoansHelperData(cfosResponse, highInterestDebt)

        return formattedData
    },

    async getAROfferFormattedData(arOfferObj) {
        return {
            ...arOfferObj, ...{
                formattedDuration: Math.ceil(arOfferObj?.terms) || null,
                formattedMonthlyPayment: Math.ceil(arOfferObj?.monthly_payment) || null,
                formattedTotal: Math.ceil(arOfferObj?.total_cost) || null,
                cfosDebtAmountCoveredByOffer: Math.ceil(arOfferObj?.amount) || null,
            }
        }
    },

    async getPersonalizedOfferFormattedData(offerObj, highInterestDebt) {
        return {
            ...offerObj, ...{ coveragePercentage: Math.round((offerObj?.amount / highInterestDebt) * 100) }
        }
    },
    //HELPERS
    /**
     * 
     * @param {*} cfosApiResponse 
     * @returns 
     */
    retrieveLoansHelperData(cfosApiResponse, highInterestDebt) {
        const cfosDataPayoffInfo = cfosApiResponse?.payoff_info || null
        const cfosDataPayoffPlan = cfosApiResponse?.payoff_plans?.[0] || null

        const cfosData = cfosDataPayoffPlan && cfosDataPayoffPlan?.payoff?.[0] ? {
            monthlyPayment: cfosDataPayoffPlan?.starting_total_monthly_payment,
            totalCostIncludingInterest: cfosDataPayoffPlan?.total_amount,
            principal: cfosDataPayoffPlan?.payoff?.[0]?.principal_paid,
            oldInterest: cfosDataPayoffPlan?.payoff?.[0]?.payments[0].interest,
            interest: cfosDataPayoffPlan?.starting_total_monthly_payment - cfosDataPayoffPlan?.payoff?.[0]?.principal_paid,
            interestRate: cfosDataPayoffInfo?.tradelines?.[0]?.debt_calculation?.interest_rate,
            estTotalCost: cfosApiResponse.payoff_plans[0].tradeline_payoff[0].amount,
            debtAmount: highInterestDebt,
            duration: cfosDataPayoffPlan?.time_in_months,
            cfosCoverage: utils.formatDollarAmount((cfosApiResponse.payoff_plans[0].tradeline_payoff[0].amount - highInterestDebt), 0),
            ceilFormat: {
                monthlyPayment: Math.ceil(cfosDataPayoffPlan?.starting_total_monthly_payment),
                totalCostIncludingInterest: Math.ceil(cfosDataPayoffPlan?.total_amount),
                principal: Math.ceil(cfosDataPayoffPlan?.payoff?.[0]?.principal_paid),
                interest: Math.ceil(cfosDataPayoffPlan?.starting_total_monthly_payment) - Math.ceil(cfosDataPayoffPlan?.payoff?.[0]?.principal_paid),
                estTotalCost: Math.ceil(cfosApiResponse.payoff_plans[0].tradeline_payoff[0].amount),
                debtAmount: Math.ceil(highInterestDebt),
            }
        } : null

        logger.log(cfosData)

        return cfosData
    },

    retrieveOverviewData(spinwheelDataObj) {
        return { ...{ spinwheelDebtData: this.retrieveDebtData(spinwheelDataObj), ...this.retrieveOpenedDebt(spinwheelDataObj) } }
    },

    retrieveFormattedSpinwheelDataData(spinwheelDataObj) {
        let openedDebtData = this.retrieveOverviewData(spinwheelDataObj).openedDebtData
        return {
            highInterestDebt: this.calculateHighInterestDebt(openedDebtData.openedCreditCards, openedDebtData.openedMiscLoans, openedDebtData.openedPersonalLoans),
            roundHighInterestDebt: Math.round(this.calculateHighInterestDebt(openedDebtData.openedCreditCards, openedDebtData.openedMiscLoans, openedDebtData.openedPersonalLoans)),
            ceilFormattedHighInterestDebt: Math.ceil(this.calculateHighInterestDebt(openedDebtData.openedCreditCards, openedDebtData.openedMiscLoans, openedDebtData.openedPersonalLoans)),
            totalCreditors: this.calculateTotalHighInterestDebtCreditors(openedDebtData.openedCreditCards, openedDebtData.openedMiscLoans, openedDebtData.openedPersonalLoans),
            creditScore: spinwheelDataObj.credit_reports?.[0].credit_score_details?.[0].credit_score,
            creditScoreAsOfDate: spinwheelDataObj.credit_reports?.[0].credit_score_details[0]?.reported_date,
            creditCardUtilization: Math.round(spinwheelDataObj.credit_card_summary?.credit_utilization)
        }

    },

    retrieveDebtData(spinwheelDataObj) {
        //Filtering BNPL and PL
        const { buyNowPayLater, personalLoans } = spinwheelDataObj.personal_loans.reduce((acc, item) => {
            if (item.creditor.industry_type === 'BUY NOW PAY LATER') {
                acc.buyNowPayLater.push(item)
            } else {
                acc.personalLoans.push(item)
            }
            return acc
        }, { buyNowPayLater: [], personalLoans: [] })

        return {
            dataCreditCards: spinwheelDataObj.credit_cards,
            dataAutoLoans: spinwheelDataObj.auto_loans,
            dataPersonalLoans: personalLoans,
            dataHomeLoans: spinwheelDataObj.home_loans,
            dataStudentLoans: spinwheelDataObj.student_loans,
            dataMiscLoans: spinwheelDataObj.miscellaneous_liabilities,
            dataBnpl: buyNowPayLater,
        }
    },

    retrieveOpenedDebt(spinwheelDataObj) {
        let debtDataObj = this.retrieveDebtData(spinwheelDataObj)
        let openedDebt = {
            openedCreditCards: debtDataObj.dataCreditCards?.filter((card) => card?.card_profile?.status === 'OPEN'),
            openedAutoLoans: this.retrieveOpenLoans(debtDataObj.dataAutoLoans),
            openedPersonalLoans: this.retrieveOpenLoans(debtDataObj.dataPersonalLoans),
            openedHomeLoans: this.retrieveOpenLoans(debtDataObj.dataHomeLoans),
            openedStudentLoans: this.retrieveOpenLoans(debtDataObj.dataStudentLoans),
            openedMiscLoans: this.retrieveOpenLoans(debtDataObj.dataMiscLoans),
            openedBnplLoans: this.retrieveOpenLoans(debtDataObj.dataBnpl)
        }

        let openLoansTotalInfo = {
            totalCreditCards: {
                amount: openedDebt.openedCreditCards?.reduce((acc, card) => {
                    acc += card?.balance_details?.outstanding_balance
                    return acc
                }, 0),
                quantity: openedDebt.openedCreditCards.length
            },
            totalAutoLoans: {
                amount: this.retrieveOpenLoansTotal(openedDebt.openedAutoLoans),
                quantity: openedDebt.openedAutoLoans.length
            },
            totalPersonalLoans: {
                amount: this.retrieveOpenLoansTotal(openedDebt.openedPersonalLoans),
                quantity: openedDebt.openedPersonalLoans.length
            },
            totalHomeLoans: {
                amount: this.retrieveOpenLoansTotal(openedDebt.openedHomeLoans),
                quantity: openedDebt.openedHomeLoans.length
            },
            totalStudentLoans: {
                amount: this.retrieveOpenLoansTotal(openedDebt.openedStudentLoans),
                quantity: openedDebt.openedStudentLoans.length
            },
            totalMiscLoans: {
                amount: this.retrieveOpenLoansTotal(openedDebt.openedMiscLoans),
                quantity: openedDebt.openedMiscLoans.length
            },
            totalBnplLoans: {
                amount: this.retrieveOpenLoansTotal(openedDebt.openedBnplLoans),
                quantity: openedDebt.openedBnplLoans.length
            }
        }

        return {
            openedDebtData: openedDebt,
            openedDebtTotal: openLoansTotalInfo
        }
    },

    retrieveOpenLoans(loans_array = []) {
        return loans_array?.filter((loan) => {
            if (
                loan.liability_profile?.status === 'OPEN' &&
                loan.balance_details?.outstanding_balance > 0
            )
                return loan
        })
    },

    // get combined value of all various open loans
    retrieveOpenLoansTotal(open_loans_array = []) {
        return open_loans_array?.reduce((acc, loan) => {
            acc += loan?.balance_details?.outstanding_balance
            return acc
        }, 0)
    },

    calculateHighInterestDebt(openCreditCards = [], openMiscLoans = [], openPersonalLoans = []) {
        const creditCardDebt = openCreditCards?.reduce((acc, card) => {
            if (card?.balance_details?.outstanding_balance > 0) {
                return acc + card?.balance_details?.outstanding_balance
            } else return acc
        }, 0)
        const miscellaneousDebt = openMiscLoans?.reduce((acc, loan) => {
            return acc + loan.balance_details?.outstanding_balance
        }, 0)
        const personalDebt = openPersonalLoans?.reduce((acc, loan) => {
            return acc + loan.balance_details?.outstanding_balance
        }, 0)

        const highInterestDebt = (creditCardDebt ?? 0) + (miscellaneousDebt ?? 0) + (personalDebt ?? 0)
        return highInterestDebt
    },

    calculateTotalHighInterestDebtCreditors(openCreditCards = [], openMiscLoans = [], openPersonalLoans = []) {
        return openCreditCards?.length + openMiscLoans?.length + openPersonalLoans?.length
    }
}