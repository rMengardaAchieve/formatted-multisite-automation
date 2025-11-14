/**
 * @author drodriguezFDR
 * @date 05-28-2024
*/

const DebtPayoffCalculatorMXPPage = require('../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_mxp_page')
const { generateNewUserData } = require('../../../../data/acx_auth/data_utils')
const smsApi = require('../../../../utils/apis/hub/sms_api')
const MXPStartSignUpPage = require('../../../../pages/acx_dashboard/mxp/onboarding/start/mxp_start_page')
const randomUtils = require('../../../../utils/random_utils')
const { experimentalFlags } = require('../../../dotcom/achieve_data')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../../../utils/utils')

const mxpFlows = {
    start: 'start',
    debtCheckup: 'debtCheckup'
}

module.exports = {

    getRandomDate() { return randomUtils.getRandomDateBetween2Dates('1945-01-01', '2006-01-01') },

    /**
     * @param {*} dob 
     * @param {*} phoneNumber 
     * @returns 
     */

    generateNewUserDataWithoutFullname(dob = this.getRandomDate(), phoneNumber = randomUtils.getRandomTwilioPhone()) {
        return generateNewUserData(dob, phoneNumber)
    },

    /**
     * @param {*} dob 
     * @param {*} phoneNumber
     * @returns 
     */
    generateNewUserDataWithFullname(dob = this.getRandomDate(), phoneNumber = randomUtils.getRandomTwilioPhone()) {
        return generateNewUserData(dob, phoneNumber, randomUtils.getRandomString('Firstname', 20), randomUtils.getRandomString('Lastname', 20))
    },

    /**
     * @param {*} dob 
     * @param {*} phoneNumber 
     * @returns 
     */
    generateFakeNewUserData(dob = this.getRandomDate(), phoneNumber = '6666669001') {
        return generateNewUserData(dob, phoneNumber)
    },

    async doMXPOnboardingUsingDebtCheckup(userData, profile = null) {
        return await this.doFullOnboardingSteps(userData, profile, mxpFlows.debtCheckup)
    },

    async doMXPOnboardingUsingSingleEmailSignup(userData, profile = null) {
        return await this.doFullOnboardingSteps(userData, profile, mxpFlows.start)
    },

    async doFullOnboardingSteps(userData, profile, flow = mxpFlows.start) {
        logger.log(`doFullOnboardingSteps | Doing full onboarding for flow: ${flow}`)
        logger.log(`User data: ${JSON.stringify(userData)}`)
        logger.log(`Profile: ${JSON.stringify(profile)}`)

        const mxpCreateProfilePage = flow == mxpFlows.start ? await this.createMXPSignUpFromEmailOnlySignup(userData) : await this.createMXPUserFromAuth0SignUp(userData)

        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyProfilePage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(userData.phoneNumber, userData.dob)
        await mxpVerifyProfilePage.isDisplayed()

        const mxpConfirmProfilePage = await mxpVerifyProfilePage.fillOTPAndContinue(await smsApi.getVerificationCodeFromTwilioSMS(userData.phoneNumber))
        await mxpConfirmProfilePage.isDisplayed()

        return await mxpConfirmProfilePage.fillFormAndContinue(profile)
    },

    //Sign Up
    async createMXPUserFromAuth0SignUp(userData) {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigate(experimentalFlags.none)
        const mxpSignUpPage = await debtPayoffCalculatorMXPPage.navigateToSignUp()
        await mxpSignUpPage.isDisplayed()

        return await mxpSignUpPage.doMXPSignUpAndContinue(userData.email, userData.password)
    },

    //Test 4
    async createMXPSignUpFromEmailOnlySignup(userData) {
        const mxpStartPage = await this.goToStartSignUpPage()
        return await mxpStartPage.doSignUpAndContinueToCreateProfile(userData.email)
    },

    //Additional methods for single steps
    async goToStartSignUpPage() {
        const mxpStartPage = new MXPStartSignUpPage()
        await mxpStartPage.navigate()
        await mxpStartPage.isDisplayed()
        return mxpStartPage
    },

    async goToMXPCheckUpStep() {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigate()
        return await debtPayoffCalculatorMXPPage.navigateToSignUp()
    },

    async doMXPSignUpFromCheckUp(email, password) {
        const mxpSignUpPage = await this.goToMXPCheckUpStep()
        await mxpSignUpPage.isDisplayed()

        return await mxpSignUpPage.doMXPSignUpAndContinue(email, password)
    },

    async createMXPUserAndProfile(userData, forceStartFlow = false) {
        let mxpCreateProfilePage
        if (utils.isAchieveExecution() && !forceStartFlow) {
            mxpCreateProfilePage = await this.doMXPSignUpFromCheckUp(userData.email, userData.password)
        } else {
            mxpCreateProfilePage = await this.createMXPSignUpFromEmailOnlySignup(userData)
        }

        await mxpCreateProfilePage.isDisplayed()
        return await mxpCreateProfilePage.fillCreateProfileFormAndContinue(userData.phoneNumber, userData.dob)
    }

}