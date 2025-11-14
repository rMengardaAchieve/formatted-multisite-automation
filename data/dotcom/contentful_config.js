/**
 * @author mhuang
 * @date 11-11-22
 */
const environmentService = require('@ffn/automation-core/utils/wdio/environment_service.js')
const utils = require('../../utils/utils.js')

async function getEnvironmentConfig() {
    const environmentSecrets = {
        prd: 'acx_prd_contentful_access_token',
        stg: 'acx_stg_contentful_access_token',
        dev: 'acx_dev_contentful_access_token',
    }
    let environment = utils.getOldEnvFormat() // Contentful is requiring staging value
    const accessToken = await utils.getSecretData(environmentSecrets[environmentService.getEnvironment()])
    return {
        accessToken,
        environment,
        space: '80jeq2aeq4l1',
    }
}

module.exports = { getEnvironmentConfig }