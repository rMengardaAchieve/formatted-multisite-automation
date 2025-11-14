/**
 * @author drodriguezFDR
 * @date 02-16-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../utils')
const oauthApi = require('../oauth-api')
const { TEN_SEC, THREE_MIN_TWENTY_SEC } = require('../../../data/constants/time')
const axios = require('axios').default
const authServiceRoute = `https://platform-api.${utils.getEnvFixed()}.ffngcp.com/consumer/product-interaction/v1/profile`

module.exports = {

    async getConfig(token, body) {
        if (token == null) token = await oauthApi.getGrowthToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        if (body) config.body = body
        return config
    },

    async getProductInteractionFromId(profileId, token = null) {
        const config = await this.getConfig(token)
        try {
            return await axios.get(`${authServiceRoute}/${profileId}/product-interactions`, config).then(response => {
                logger.log('getProductInteractionFromId | Result: ', JSON.stringify(response.data['product_interactions']))
                return response.data['product_interactions']
            })
        } catch (error) {
            logger.log('getProductInteractionFromId | Error', error)
            throw (error)
        }
    },

    async waitForProductInteractionToContains(profileId, expectedStatus, expectedProduct = null, token = null) {
        logger.log(`waitForProductInteractionToContains | Waiting for ${profileId} to get a interaction in ${expectedStatus}`)
        await browser.waitUntil(async () => {
            let prdInteraction = await this.getProductInteractionFromId(profileId, token)
            let found = false
            for (let i = 0; i < prdInteraction.length && found == false; i++) {
                await logger.log(prdInteraction[i])
                await logger.log(`Product: ${prdInteraction[i].product} - Status: ${prdInteraction[i].status}`)
                if (expectedProduct != null) {
                    if (prdInteraction[i].status == expectedStatus && prdInteraction[i].product == expectedProduct) {
                        found = true
                    }
                } else {
                    if (prdInteraction[i].status == expectedStatus) {
                        found = true
                    }
                }
            }
            return found
        }, {
            timeout: THREE_MIN_TWENTY_SEC,
            timeoutMsg: `waitForProductInteractionToContains | There are not any product interaction with status: ${expectedStatus} in profileId = ${profileId}`,
            interval: TEN_SEC
        })

        return
    }
}