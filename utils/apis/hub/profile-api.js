/**
 * @author drodriguezFDR
 * @date 08-16-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../utils')
const oauthApi = require('../oauth-api')
const axios = require('axios').default
const profileServiceRoute = `https://platform-api.${utils.getEnvFixed()}.ffngcp.com/consumer/profile/v1/profile`
const { mainUser } = require('../../../data/acx_auth/leads_data.js').getLeads()

module.exports = {

    formatBody(body) {
        let str = JSON.stringify(body)
        str = str.replace('lastName', 'last_name')
        str = str.replace('firstName', 'first_name')

        return JSON.parse(str)
    },

    getSSNBody(ssn) {
        return { 'ssn': ssn }
    },

    async createProfileId(email, profile = { firstname: null, lastname: null, dob: null, phone: null, street: null, city: null, state: null, zip: null, brand: null }, token = null) {
        if (token == null) token = await oauthApi.getGrowthToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }

        let body = {
            'first_name': profile.firstname == null ? mainUser.firstname : profile.firstname,
            'last_name': profile.lastname == null ? mainUser.lastname : profile.lastname,
            'dob': profile.dob == null ? mainUser.dob : profile.dob,
            'brand': profile.brand == null ? 'BRAND_ACHIEVE' : profile.brand, //BRAND_ACHIEVE, BRAND_FDR
            'addresses': [
                {
                    'zip': profile.zip == null ? mainUser.zip : profile.zip,
                    'street1': profile.street == null ? mainUser.street : profile.street,
                    'city': profile.city == null ? mainUser.city : profile.city,
                    'state': profile.state == null ? mainUser.state : profile.state,
                    'primary': true
                }
            ],
            'emails': [
                {
                    'email': email,
                    'primary': true
                }
            ],
            'phones': [
                {
                    'number': profile.phone == null ? mainUser.phone : profile.phone,
                    'type': 2,
                    'primary': true
                }
            ]
        }

        try {
            return await axios.post(`${profileServiceRoute}`, body, config).then(response => {

                logger.log('createProfileId | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('Error', error)
            throw (error)
        }
    },

    async getProfileById(profileId, token = null) {

        if (token == null) token = await oauthApi.getGrowthToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }

        try {
            return await axios.get(`${profileServiceRoute}/${profileId}`, config).then(response => {
                logger.log('getProfileById | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('getProfileById | Error', error)
            throw (error)
        }
    },

    async updateProfileId(profileId, body = {}, token = null) {
        logger.log(`updateProfileId | Updting profileId: ${profileId} with body: ${JSON.stringify(body)}`)
        body = this.formatBody(body)

        if (token == null) token = await oauthApi.getGrowthToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }

        try {
            return await axios.patch(`${profileServiceRoute}/${profileId}`, body, config).then(response => {
                logger.log('updateProfileId | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('updateProfileId | Error', error)
            throw (error)
        }
    }

}