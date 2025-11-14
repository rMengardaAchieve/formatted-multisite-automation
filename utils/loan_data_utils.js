/**
 * @author drodriguezFDR
 * @date 06-01-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('./utils')

module.exports = {
    async getAplLoanData(userData, xml) {
        logger.log(userData)
        const parsedJson = (await utils.parseXml2Json(xml))
        const loanData = this.getDataFromXML(parsedJson)
        return { ...userData, ...loanData }
    },

    getDataFromXML(parsedXml) {
        let loanInfo = {}
        if (parsedXml.NLS.LOAN !== undefined) loanInfo = { ...loanInfo, ... this.getLoanInfo(parsedXml) }
        if (parsedXml.NLS.TRANSACTIONS !== undefined) loanInfo = { ...loanInfo, ... this.getTransactionInfo(parsedXml) }

        return loanInfo
    },

    getLoanInfo(parsedXml) {
        let json = {}
        if (parsedXml.NLS.LOAN[0].ACH?.[0].$.Amount !== undefined) json = { ...json, ...{ amount: parsedXml.NLS.LOAN[0].ACH[0].$.Amount } }
        if (parsedXml.NLS.LOAN[0].ACH?.[0].$.BillingStartDate !== undefined) json = { ...json, ...{ billingStartDate: parsedXml.NLS.LOAN[0].ACH[0].$.BillingStartDate } }
        if (parsedXml.NLS.LOAN[0].ACH?.[0].$.BillingStartDateDayValue !== undefined) json = { ...json, ...{ billingStartDateValue: parsedXml.NLS.LOAN[0].ACH[0].$.BillingStartDateDayValue } }

        return json
    },

    getTransactionInfo(parsedXml) {
        let json = {}
        if (parsedXml.NLS.TRANSACTIONS?.[0]?.TRANSACTIONCODE?.[0].$.DateDue !== undefined) json = { ...json, ...{ dateDue: parsedXml.NLS.TRANSACTIONS[0].TRANSACTIONCODE[0].$.DateDue } }

        return json
    },

    updateUserDataFromSingleGraphqlInfo(userData, graphql) {
        userData.balance = graphql.formattedBalance
        if (graphql.formattedDue != '$0.00') {
            userData.dueAmount = graphql.formattedDue
        } else {
            userData.dueAmount = 'None'
        }

        return userData
    }

}