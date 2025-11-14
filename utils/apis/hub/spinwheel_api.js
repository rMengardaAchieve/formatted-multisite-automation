/**
 * @author drodriguezFDR
 * @date 04-08-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../utils')
const oauthApi = require('../oauth-api.js')
const axios = require('axios').default
const profileServiceRoute = `https://platform-api.${utils.getEnvFixed()}.ffngcp.com/credit/spinwheel/v1/profile/`

module.exports = {

    async getSpinwheelProfileData(profileId) {
        let token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: {}
        }
        try {
            logger.log(`getSpinwheelProfileData | Getting Spinwheel information: ${profileServiceRoute}${profileId}`)
            return await axios.get(`${profileServiceRoute}${profileId}`, config).then(response => {

                //logger.log('getSpinwheelProfileData | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('Error', error)
            throw (error)
        }
    }

}