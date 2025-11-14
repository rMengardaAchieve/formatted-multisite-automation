/**
 * @author drodriguezFDR
 * @date 12-28-2022
*/
const AchieveBasePage = require('../../achieve_base_page.js')
const CreatePasswordPage = require('../../acx_auth/main/reset_password/check_email_page.js')
const HeaderSection = require('../shared_components/header_page.js')

class ChangePasswordModalPage extends AchieveBasePage {

    constructor(email, siteInfo) {
        super()
        this.email = email
        this.siteInfo = siteInfo
    }

    //Change Password Modal
    get modalTitle() { return $('div.MuiDialog-container h2') }
    get closeButton() { return $('div.MuiDialog-container h2 > button') }

    get modalText() { return $('.MuiDialog-container div.MuiDialogContent-dividers > p') } //Required data-testids
    get cancelButton() { return $('//button[contains(.,"Cancel")]') }
    get continueButton() { return $('//button[contains(.,"Got it")]') }

    //Content
    get titleContent() { return 'You are about to leave Achieve' }
    get modalTextContent() {
        return `To reset your password, you will first be logged out of your account. We'll send a password reset email to ${this.email}. Click the link in your email to create a new password and sign back in.`
    }
    get cancelContent() { return 'Cancel' }
    get continueContent() { return 'Got it' }

    //Tracking Events
    get getProductPage() { return 'Products' }
    get ehTrackingPageData() {
        return {
            pageTitle: this.getProductPage,
            pageName: this.getProductPage,
            pagePath: this.getProductPage,
            repoName: this.siteInfo.acxDashboardRepoName
        }
    }

    getEhChangePassCancelClickTracking() {
        return {
            'application': `${this.siteInfo.acxDashboardRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithFlowEvent(this.ehTrackingPageData), ...{
                    //'flow_step_name': 'Member Dashboard | Products: Dashboard Modal Button Click'
                    'track_event': 'Change Password Dialog Closed'
                }
            },
            'event_action': 'click',
            'event_name': `${this.siteInfo.acxDashboardRepoName} | Products - Dashboard Modal Button Click`
        }
    }

    getEhChangePassCancelClickTrackingIds() {
        return {
            'event_name': `${this.siteInfo.acxDashboardRepoName} | Products - Dashboard Modal Button Click`,
            'ids': {
                'auth0_email': this.email,
                'visit_id': '${randomValue}'
            }
        }
    }

    async isDisplayed() {
        await this.modalTitle.waitForExist()
        await this.modalTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        this.logger.log('Verifying Change Modal is not displayed')
        await this.modalTitle.waitForDisplayed({ reverse: true })
    }

    async validateModalContent() {
        await this.isDisplayed()
        await this.modalTitle.validateText(this.titleContent)
        //Required fix for Safari browsers
        let modalText = (await this.modalText.getText()).replace(/\n+/g, '').replace(/\s+/g, ' ').trim()

        await browser.addStep('validateModalContent | Validating modal text', modalText == this.modalTextContent)
        //await this.modalText.validateText(this.modalTextContent)
        //await this.cancelButton.validateText(this.cancelContent)
        await this.cancelButton.waitForExist({ reverse: true })
        await this.continueButton.validateText(this.continueContent)

        await this.validateCloseActions()
    }

    async validateCloseActions() {
        const headerSection = new HeaderSection()
        this.logger.log('validateCloseActions | Closing Change pass modal using close button')
        await this.closeButton.click()
        await this.isNotDisplayed()
        await headerSection.goToChangePasswordModal()
        await this.isDisplayed()
        //this.logger.log('validateCloseActions | Closing Change pass modal using cancel button')
        //await this.cancelButton.click()
        //await this.isNotDisplayed()
    }

    async confirmModal() {
        await this.isDisplayed()
        await this.continueButton.waitForClickable()
        await this.continueButton.jsClick()
        return new CreatePasswordPage()
    }

    async verifyChangePasswordModalTracking() {
        await this.validateEHTrackingOnForm()
    }

    async validateEHTrackingOnForm() {
        await this.resetInterceptor()
        await browser.pause(2000) //Interceptor is not recognizing click event. Looks like was not initialized

        //Verifying Cancel
        await this.cancelButton.click()
        await this.isNotDisplayed()
        await this.validateTracking(this.getEhChangePassCancelClickTracking(), true)
        await this.validateTrackingIds(this.getEhChangePassCancelClickTrackingIds(), true)
    }

}

module.exports = ChangePasswordModalPage