/**
 * @author mhuang
 * @date 03-22-2024
*/

const axios = require('axios').default
const logger = require('@ffn/automation-core/utils/wdio/logger')
const smsServiceUtils = require('@ffn/automation-core/utils/phone/sms_service.js')
const oauthApi = require('../oauth-api')
const achieveTextCode = 'Your Spinwheel - Sandbox verification code is: '

module.exports = {

    /**
     * Will return a string with the url
     * @param {*} phoneNumber phone string formated with country cpde +16666669001
     * @returns URL with the received phoneNumber
     */
    getTwilioUrl(phoneNumber) {
        logger.log(`Twilio service URL: ${`https://dev.comm.ffngcp.com/phone/v1/sms/list/${phoneNumber}?limit=5&additional_number=${phoneNumber}`}`)
        return `https://stg.comm.ffngcp.com/phone/v1/sms/list/${phoneNumber}?limit=5`
    },

    async getConfig(token, body) {
        if (token == null) token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        if (body) config.body = body
        return config
    },

    async getVerificationCodeFromSMS(phoneNumber) {
        let smsObj = [], i = 1
        do {
            logger.log(`getVerificationCodeFromSMS | Getting SMS for number +1${phoneNumber} | Attemp ${i}`)
            // Pausing here for 3s to ensure that API has enough time to get the newest SMS from test
            await browser.pause(3000)
            //Getting SMS
            let smsData = (await smsServiceUtils.listSMS({ number: `+1${phoneNumber}` })).sms
            logger.log(smsData)
            smsObj = smsData.filter(obj => obj.text.includes(achieveTextCode))

            logger.log(`getVerificationCodeFromSMS | SMS with Achieve Text code ${smsObj.length}`)
            i++
        } while (i <= 4 && smsObj.length == 0)

        let lastSmsCode = (smsObj[smsObj.length - 1].text).match(/\d+/)[0]
        logger.log(`getVerificationCodeFromSMS | SMS CODE: ${lastSmsCode}`)
        return lastSmsCode
    },

    /**
     * Will call to Platform Twilio SMS service to retrieve the OTP code
     * @param {String} phoneNumber String phoneNumber in format 6666669001
     * @returns 6-digit OTP code in String format
     */
    async getVerificationCodeFromTwilioSMS(phoneNumber) {
        let smsObj = [], i = 1
        do {
            logger.log(`getVerificationCodeFromTwilioSMS | Getting SMS for number +1${phoneNumber} | Attemp ${i}`)
            // Pausing here for 3s to ensure that API has enough time to get the newest SMS from test
            await browser.pause(3000)
            //Getting SMS
            let smsData = await this.getSmsUsingTwilio(`+1${phoneNumber}`)
            logger.log(smsData)
            smsObj = smsData.filter(obj => obj.text.includes(achieveTextCode))

            logger.log(`getVerificationCodeFromTwilioSMS | SMS with Achieve Text code ${smsObj.length}`)
            i++
        } while (i <= 4 && smsObj.length == 0)

        let lastSmsCode = (smsObj[0].text).match(/\d+/)[0]
        logger.log(`getVerificationCodeFromTwilioSMS | SMS CODE: ${lastSmsCode}`)
        return lastSmsCode
    },

    async getSmsUsingTwilio(phoneNumber, token = null) {
        const config = await this.getConfig(token)
        try {
            return await axios.get(this.getTwilioUrl(phoneNumber), config).then(response => {
                logger.log('getSmsUsingTwilio | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('getSmsUsingTwilio | Error', error)
            throw (error)
        }
    },

}