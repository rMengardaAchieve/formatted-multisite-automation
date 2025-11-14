/**
 * @author drodriguezFDR
 * @date 11-24-2023
*/

const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const authenticationApi = require('../../utils/apis/hub/authentication_api.js')
const utils = require('../../utils/utils.js')
const randomUtils = require('../../utils/random_utils.js')

module.exports = {
    async generateNewUserWithPassword() {
        //Data creation
        let userData = { email: mailosaurService.generateTeamEmail('acx_automation'), firstName: 'Mark', lastName: 'Mayerberger', password: 'Authpassword1' }

        await authenticationApi.createAuthenticationUserWithPassword(userData)
        userData.newPassword = utils.getRandomPass()

        logger.log('Created user: ' + JSON.stringify(userData))
        return userData
    },

    async generateNewUserWithOtp() {
        //Data creation
        let userData = { email: mailosaurService.generateTeamEmail('acx_automation'), firstName: 'Mark', lastName: 'Mayerberger' }
        await authenticationApi.createAuthenticationUserWithOTP(userData)
        logger.log('Created Passwordless user: ' + JSON.stringify(userData))

        return userData
    },

    generateNewUserData(dob = null, phoneNumber = null, firstname = null, lastname = null) {
        let userData
        let prefix = `acx_automation_${utils.getBrandConfig()}_`
        //Data creation
        if (firstname != null && lastname != null) {
            userData = { email: mailosaurService.generateTeamEmail(`${randomUtils.getRandomString(prefix, 6, true)}`), password: 'Authpassword1', 'dob': dob, 'phoneNumber': phoneNumber, 'firstname': firstname, 'lastname': firstname }
        } else {
            userData = { email: mailosaurService.generateTeamEmail(`${randomUtils.getRandomString(prefix, 6, true)}`), password: 'Authpassword1', 'dob': dob, 'phoneNumber': phoneNumber }
        }
        return userData
    }

}