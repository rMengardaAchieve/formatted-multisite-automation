/**
 * @author drodriguezFDR
 * @date 07-25-2023
*/
const axios = require('axios')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../utils')

module.exports = {

    getAchieveSecretUser() { return `acx_${utils.getEnvFixed()}_oauth_user` },
    getAchieveSecretPass() { return `acx_${utils.getEnvFixed()}_oauth_pass` },
    getAcxDashboardSecretUser() { return `acx_${utils.getEnvFixed()}_oauth_acxDashboard_user` },
    getAcxDashboardSecretPass() { return `acx_${utils.getEnvFixed()}_oauth_acxDashboard_pass` },
    getGrowthSecretUser() { return `acx_${utils.getEnvFixed()}_oauth_growth_user` },
    getGrowthSecretPass() { return `acx_${utils.getEnvFixed()}_oauth_growth_pass` },

    getTokenUrl() {
        return `https://oauth.${utils.getEnvFixed()}.ffngcp.com/v1/token?grant_type=client_credentials`
    },

    getConfig(user, secret) {
        const config = {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'accept': 'application/json'
            },
            auth: {
                username: user,
                password: secret
            }
        }
        return config
    },

    async getOauthToken(user, secret) {

        const config = this.getConfig(user, secret)
        try {
            return await axios.post(this.getTokenUrl(), null, config).then(response => {
                logger.log('getOauthToken | Result: ', JSON.stringify(response.data))
                return (response.data.access_token)
            })
        } catch (error) {
            logger.log('getOauthToken | Error', error)
            throw (error)
        }
    },

    async getAchieveToken(user, pass) {
        if (!user || !pass) {
            user = await utils.getSecretData(this.getAchieveSecretUser())
            pass = await utils.getSecretData(this.getAchieveSecretPass())
        }
        return await this.getOauthToken(user, pass)
    },

    async getAcxDashboardToken() {
        const user = await utils.getSecretData(this.getAcxDashboardSecretUser())
        const pass = await utils.getSecretData(this.getAcxDashboardSecretPass())
        return await this.getOauthToken(user, pass)
    },

    async getGrowthToken() {
        const user = await utils.getSecretData(this.getGrowthSecretUser())
        const pass = await utils.getSecretData(this.getGrowthSecretPass())
        return await this.getOauthToken(user, pass)
    }

}