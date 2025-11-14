/**
 * @author drodriguezFDR
 * @date 04-08-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../utils')
const oauthApi = require('../oauth-api.js')
const axios = require('axios').default
const cfosRoute = `https://dp-nds-gw-v2.${utils.getEnvFixed()}.ffngcp.com/assessment/cfos/v2/payoff`

module.exports = {

    async getConfig() {
        let token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        return config
    },

    async getCfosData(profileId, highInterestAmount) {
        const config = await this.getConfig(profileId, highInterestAmount)
        let body = {
            'cerebro_pid': profileId,
            'amortization': true,
            'strategies': [
                'MINIMUM'
            ],
            'tradelines': [
                {
                    'balance': highInterestAmount,
                    'revolving_or_installment': 'R'
                }
            ]
        }
        try {
            logger.log('getCfosData | Retrieve CFOS data')
            return await axios.post(cfosRoute, body, config).then(response => {

                //logger.log('getCfosData | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('Error', error)
            throw (error)
        }
    }

}