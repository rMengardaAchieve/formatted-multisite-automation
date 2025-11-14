/**
 * @author drodriguezFDR
 * @date 09-12-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const authenticationApi = require('./apis/hub/authentication_api')
const { createHash } = require('crypto')

module.exports = {
    //DATA PREPARE
    async buildIdsObject(idsBaseline, email = null) {
        if (email != null) {
            const authData = (await authenticationApi.getAuthenticationUserData(email)).user
            idsBaseline.auth0_email = email
            idsBaseline.auth0_email_hash = createHash('sha256').update(email).digest('hex')
            idsBaseline.auth0_user_id = authData.id
            idsBaseline.profile_id = authData.primary_profile_id
        }

        return idsBaseline
    },

    //HELPERS
    async getTrackingEventByEvent(eventName, includePendingRequest) {
        logger.log('getTrackingEventByEvent | Verifying event: ' + eventName)
        await this.waitForTrackingEventByName(eventName, includePendingRequest)
        let requests = await browser.getRequests({ includePending: includePendingRequest })
        let foundRequest = requests.find(request => {
            return request.body?.event_name == eventName
        })

        await browser.addStep('Verifying if event was found', foundRequest !== undefined)
        return foundRequest.body
    },

    async waitForTrackingEventByName(eventName, includePendingRequest) {
        logger.log('waitForTrackingEventByName | Waiting for event: ' + eventName)
        return await browser.waitUntil(async function () {
            let requests = await browser.getRequests({ includePending: includePendingRequest })
            //For debug
            /*
            console.log('==============================================================================================================')
            for (let request of requests) {
                logger.log(request.body?.event_name)
            }
            //console.log('==============================================================================================================')
            */
            return (requests.find(request => {
                return request.body?.event_name == eventName
            }) !== undefined)
        })
    }

}