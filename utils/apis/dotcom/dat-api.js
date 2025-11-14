const { formatValueToStringCurrency } = require('../../utils')
const fetch = require('node-fetch')
const utils = require('../../utils')

const datToolUrl = `https://achieve.${utils.getEnvFixed()}.ffngcp.com/api/achieve-tools/debt-assessment`

function parseResponseData(res) {
    return {
        currentTotal: formatValueToStringCurrency(Math.round(res.current_assessment.cfos.payoff_plans[0].total_amount)),
        currentMonthly: formatValueToStringCurrency(Math.round(res.current_assessment.cfos.payoff_plans[0].starting_total_monthly_payment)),
        achieveTotal: formatValueToStringCurrency(Math.round(res.default_offers.ar_offers[1].total_cost)),
        achieveMonthly: formatValueToStringCurrency(Math.round(res.default_offers.ar_offers[1].monthly_payment)),
        waitTotal: formatValueToStringCurrency(Math.round(res.projected_assessment.cfos.payoff_plans[0].total_amount)),
        waitMonthly: formatValueToStringCurrency(Math.round(res.projected_assessment.cfos.payoff_plans[0].starting_total_monthly_payment)),
        waitMoreTotal: formatValueToStringCurrency(Math.round(res.projected_assessment.cfos.payoff_plans[0].total_amount) - Math.round(res.current_assessment.cfos.payoff_plans[0].total_amount)),
        waitMoreMonthly: formatValueToStringCurrency(Math.round(res.projected_assessment.cfos.payoff_plans[0].starting_total_monthly_payment) - Math.round(res.current_assessment.cfos.payoff_plans[0].starting_total_monthly_payment)),
        estSavingsMonthly: formatValueToStringCurrency(Math.round(res.current_assessment.cfos.payoff_plans[0].starting_total_monthly_payment) - Math.round(res.default_offers.ar_offers[1].monthly_payment)),
    }
}

module.exports = {
    requestDatApi: async function(debtAmount) {
        let res
        const requestOptions = {
            method: 'POST',
            body: `{"estimated_debt": "${debtAmount}"}`
        }
    
        await fetch(datToolUrl, requestOptions)
            .then(response => response.text())
            .then(result => {
                res = JSON.parse(result)
            })
            .catch(error => {
                return error
            })

        return parseResponseData(res)
        
    },
    parseResponseData
}