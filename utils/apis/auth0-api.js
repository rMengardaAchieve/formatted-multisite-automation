/**
 * @author drodriguezFDR
 * @date 10-31-2023
*/
const axios = require('axios').default
const Querystring = require('querystring')
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const utils = require('../utils')

//auth0 APIs
const auth0TokenURL = {
    stg: 'https://ffn-stg.us.auth0.com/oauth/token',
    dev: 'https://ffn-dev.us.auth0.com/oauth/token',

}

const auth0URL = {
    stg: 'https://ffn-stg.us.auth0.com/api/v2/',
    dev: 'https://ffn-dev.us.auth0.com/api/v2/'
}

const auth0TokenCredentials = {
    stg: {
        grant_type: 'client_credentials',
        client_id: '${value_must_be_on_gcloudSecrets_and_local_env}',
        client_secret: '${value_must_be_on_gcloudSecrets_and_local_env}',
        audience: auth0URL.stg
    },

    dev: {
        grant_type: 'client_credentials',
        client_id: '${value_must_be_on_gcloudSecrets_and_local_env}',
        client_secret: '${value_must_be_on_gcloudSecrets_and_local_env}',
        audience: auth0URL.dev,
    }

}

const qaRole = {
    roles: [
        'rol_EbtLPFPQqfIlrzK7'
    ]
}

let auth0Token

module.exports = {
    getClientIdSecret() { return `acx_${utils.getEnvFixed()}_auth0_client_id` },
    getClientSecret() { return `acx_${utils.getEnvFixed()}_auth0_client_secret` },

    async getConfig(token, body) {
        if (token == null) token = await this.getAuth0Token(token)
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        if (body) config.body = body
        return config
    },

    setBody: async function () {
        let secrets = { client_id: await utils.getSecretData(this.getClientIdSecret()), client_secret: await utils.getSecretData(this.getClientSecret()) }
        let body = Querystring.stringify({ ...auth0TokenCredentials[environmentUtil.getEnvironment()], ...secrets })
        return body
    },

    getAuth0Token: async function () {
        if (auth0Token) return auth0Token
        else {
            const reqBody = await this.setBody()
            const response =
                await new Promise((resolve, reject) => {

                    // Control the timeout because sometimes it gets stuck:
                    const timeoutId = setTimeout(function () {
                        reject('Timeout getting Auth0 token!')
                    }, 10000)

                    const headers = {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Authorization': 'No Auth'
                    }

                    axios.post(auth0TokenURL[environmentUtil.getEnvironment()], reqBody, { headers }).then(response => {
                        clearTimeout(timeoutId)
                        resolve(response)
                    }).catch((error) => {
                        clearTimeout(timeoutId)
                        logger.error('getAuth0Token ERROR')
                        logger.log(error)
                        reject(error)
                    })
                })
            logger.log('Token:', response)
            auth0Token = await response.data.access_token
            return auth0Token
        }
    },

    async getUserInfoByEmail(userEmail, token = null) {

        const config = await this.getConfig(token)

        try {
            return await axios.get(`${auth0URL[environmentUtil.getEnvironment()]}users-by-email?email=${userEmail}`, config).then(response => {
                logger.log('getUserInfoByEmail | Result: ', JSON.stringify(response.data))
                return response.data[0]
            })
        } catch (error) {
            logger.log('getUserInfoByEmail | Error', error)
            throw (error)
        }
    },

    updateUserRole: async function (userId) {
        const token = await this.getAuth0Token()
        logger.log('Auth0 Token is ' + token)
        const response =
            await new Promise((resolve, reject) => {

                // Control the timeout because sometimes it gets stuck:
                const timeoutId = setTimeout(function () {
                    reject('Timeout updating role!')
                }, 35000)

                const headers = {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
                axios.post(`${auth0URL[environmentUtil.getEnvironment()]}users/auth0|${userId}/roles`, qaRole, { headers }).then(response => {
                    clearTimeout(timeoutId)
                    resolve(response)

                }).catch((error) => {
                    clearTimeout(timeoutId)
                    logger.error('updateUserRole ERROR')
                    reject(error)
                })
            })
        logger.log(await response.status)
    },
}