/**
 * @author drodriguezFDR
 * @date 07-25-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../utils')
const oauthApi = require('../oauth-api')
const axios = require('axios').default
const authServiceRoute = utils.isAchieveExecution() ? `https://platform-api.${utils.getEnvFixed()}.ffngcp.com/consumer/authentication/v1/user` : `https://ffn-consumer-authentication-fdr.${utils.getEnvFixed()}.ffngcp.com/consumer/authentication/v1/user`

module.exports = {

    async getConfig(token = null, body = null, useAcxDashboarduser = true) {
        if (token == null && useAcxDashboarduser) token = await oauthApi.getAcxDashboardToken()
        if (token == null && !useAcxDashboarduser) token = await oauthApi.getAchieveToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        if (body != null) config.body = body
        return config
    },

    async getAuthenticationUserData(userEmail, token = null) {

        const config = await this.getConfig(token)
        try {
            return await axios.get(`${authServiceRoute}/${userEmail}`, config).then(response => {
                logger.log('getAuthenticationUser | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('getAuthenticationUserData | Error', error)
            throw (error)
        }
    },

    async getPrimaryProfileIdFromUser(userEmail, token = null) {
        let userData = await this.getAuthenticationUserData(userEmail, token)
        logger.log('getPrimaryProfileIdFromUser | Primary profile id: ', userData.user.primary_profile_id)

        return userData.user.primary_profile_id
    },

    getBody({ email, firstName, lastName, profileIds, password, metadata }) {
        let body = {
            'user': {
                'email': email,
                'first_name': firstName,
                'last_name': lastName,
            },
            'password': password
        }

        if (profileIds !== null && profileIds !== undefined) body = { ...body, ...{ profile_ids: profileIds } }
        if (metadata !== null && metadata !== undefined) { body['user'] = { ...body['user'], ... { 'metadata': metadata } } }

        return body
    },

    async createAuthenticationUserWithPassword({ email, firstName, lastName, profileIds, body, password = null, metadata }, token = null) {
        if (!body) {
            body = this.getBody({ email, firstName, lastName, profileIds, password, metadata })
            body.password_reset_type = 'PASSWORD_RESET_TYPE_LINK'
        }
        const config = await this.getConfig(token, body, false)

        try {
            return await axios.post(`${authServiceRoute}`, body, config).then(response => {
                logger.log('createAuthenticationUser | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('createAuthenticationUser | Error', error)
            throw (error)
        }
    },

    async createAuthenticationUserWithOTP({ email, firstName, lastName, profileIds }, token = null) {
        const body = this.getBody({ email, firstName, lastName, profileIds })
        body.is_password_required = false
        body.is_password_set = false
        body.password_reset_type = 'PASSWORD_RESET_TYPE_LINK'

        const config = await this.getConfig(token, body, false)

        try {
            return await axios.post(`${authServiceRoute}`, body, config).then(response => {
                logger.log('createAuthenticationUser | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('createAuthenticationUser | Error', error)
            throw (error)
        }
    },

    async updateAuthenticationService(userId, body, token = null) {
        if (token == null) token = await oauthApi.getGrowthToken()

        const config = await this.getConfig(token)

        try {
            return await axios.patch(`${authServiceRoute}/${userId}`, body, config).then(response => {
                logger.log('updateAuthenticationService | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('updateAuthenticationService | Error', error)
            throw (error)
        }
    },

    async forceUserToSetupPassword(email, token = null) {
        if (token == null) token = await oauthApi.getAchieveToken()
        let userId = (await this.getAuthenticationUserData(email, token)).user.id
        await browser.addStep('forceUserToSetupPassword | userId must not be undefined', (userId !== undefined && userId !== null))
        const response = await this.updateAuthenticationService(userId, { 'is_password_required': true })
        logger.log(response.user)
        return response.user
    }

}