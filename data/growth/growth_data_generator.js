/**
 * @author drodriguezFDR
 * @date 02-25-2024
*/

const EligibilityPage = require('@ffn/growth-automation/pages/loans/eligibility_base_page.js')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MpProductPickerPage = require('../../pages/external_sites/growth/e2e/mp_product_picker_page.js')
const getAuthenticationApi = require('../../utils/apis/hub/authentication_api.js')
const productInteractionApi = require('../../utils/apis/hub/product_interaction_api.js')
const dashboardData = require('../acx_dashboard/achieve/dashboard_data.js')

module.exports = {

    setupAddressDataForGrowthFormat(addressProfile) {
        return { address: addressProfile.street, city: addressProfile.city, state: addressProfile.state, zip: addressProfile.zip }
    },

    async goToProductPicker() {
        const productPickerPage = new MpProductPickerPage()
        await productPickerPage.navigate()
    },

    async initialize602Flow() {
        logger.log('initialize602Flow | Initializing flow 602')
        await this.goToProductPicker()
        return new EligibilityPage()
    },

    async createLoanUsingFlow602(testProfile, { hasApl = null, hasAhl = null, hasAr = null, waitForApplicant = false } = {}) {
        const email = mailosaurService.generateTeamEmail('acx_automation')
        logger.log(`createLoanUsingFlow602 | Creating new loan application for email: ${email}`)
        const eligibilityPage = await this.initialize602Flow()
        logger.log('initialize602Flow | Filling Eligibility loan')
        const contactInfoPage = await eligibilityPage.fillLoanInfoForm(testProfile)
        logger.log('initialize602Flow | Filling contact form')
        const addressPage = await contactInfoPage.fillContactForm(email, testProfile)
        logger.log('initialize602Flow | User email: ' + email)
        logger.log('initialize602Flow | Filling Address form')
        const offersPage = await addressPage.fillAddressFormAndGoToOffers(this.setupAddressDataForGrowthFormat(testProfile))
        logger.log('initialize602Flow | Verifying offers page is visible')
        await offersPage.isDisplayed()

        //Assertion
        logger.log(`initialize602Flow | Verifying offers assertion: ${JSON.stringify({ hasApl, hasAhl, hasAr })}`)

        if (hasAhl !== null) {
            if (hasAhl) await offersPage.verifyAhlCardVisiblity(true); else { await offersPage.verifyAhlCardVisiblity(false) }
        }
        if (hasApl !== null) {
            if (hasApl) {
                await offersPage.verifyAplCardVisiblity(true)
                if (waitForApplicant) { //This is for FPLUS only seeing will be pre-selected
                    const authenticationData = await getAuthenticationApi.getAuthenticationUserData(email)
                    await productInteractionApi.waitForProductInteractionToContains(authenticationData.user.primary_profile_id, dashboardData.loanStates.hub.applicant)
                }
            } else {
                await offersPage.verifyAplCardVisiblity(false)
            }
        }
        if (hasAr !== null) {
            if (hasAr) await offersPage.verifyArCardVisiblity(true); else { await offersPage.verifyArCardVisiblity(false) }
        }

        return email
    },

    async createProspectUserUsingPxp(testProfile) {
        const email = mailosaurService.generateTeamEmail('acx_automation')
        logger.log(`createLoanUsingFlow602 | Creating new loan application for email: ${email}`)
        const eligibilityPage = await this.initialize602Flow()
        logger.log('initialize602Flow | Filling Eligibility loan')
        const contactInfoPage = await eligibilityPage.fillLoanInfoForm(testProfile)
        logger.log('initialize602Flow | Filling contact form')
        const addressPage = await contactInfoPage.fillContactForm(email, testProfile)
        logger.log('initialize602Flow | User email: ' + email)
        await addressPage.isDisplayed()

        return email
    }

}