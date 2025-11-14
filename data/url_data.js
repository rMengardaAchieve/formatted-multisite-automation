const environmentService = require('@ffn/automation-core/utils/wdio/environment_service')

module.exports = {
    brand: {
        achieve: {
            prd: 'https://www.achieve.com',
            login_prod: 'https://login.achieve.com',
            uat: 'https://achieve.prd.ffngcp.com',
            staging: 'https://achieve.stg.ffngcp.com', // Temp Keeping in case some method is using staging
            stg: 'https://achieve.stg.ffngcp.com',
            login_staging: 'https://login-achieve-stg.ffngcp.com',
            dev: 'https://achieve.dev.ffngcp.com',
            login_dev: 'https://login-achieve-dev.ffngcp.com',
            sandbox: 'https://achieve.sbx.ffngcp.com',
            cameron: 'https://csimmons-achieve.dev.ffngcp.com',
            carlos: 'https://ctoledo-achieve.dev.ffngcp.com',
            collin: 'https://cothomas-achieve.dev.ffngcp.com',
            egber: 'https://einsignares-achieve.dev.ffngcp.com',
            federico: 'https://fcallero-achieve.dev.ffngcp.com',
            jerome: 'https://jsicat-achieve.dev.ffngcp.com',
            zach: 'https://zball-achieve.dev.ffngcp.com',
            feature_a: 'https://featurea-achieve.dev.ffngcp.com',
            feature_b: 'https://featureb-achieve.dev.ffngcp.com',
        },
        fdr: {
            prd: 'https://www.freedomdebtrelief.com',
            stg: 'https://fdr.stg.fdrgcp.com'
        },
        ffn: {
            dev: 'https://ffn-com.dev.ffngcp.com',
            stg: 'https://ffn-com.stg.ffngcp.com',
            sbx: 'https://ffn-com.sbx.ffngcp.com',
            prd: 'https://www.freedomfinancialnetwork.com'
        },
        wfs: {
            lowerEnv: `https://weeklyfinancialsolutions.${environmentService.getEnvironment()}.ffngcp.com`,
            prd: 'https://www.weeklyfinancialsolutions.com'
        }
    }
}