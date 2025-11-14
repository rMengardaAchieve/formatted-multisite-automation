/**
 * @author drodriguezFDR
 * @date 02-03-2023
*/

const cssUtils = require('../../../../utils/css_utils')

class NotificationSectionPage {

    get notificationTitleContainer() { return $('div[class*="Notification_notification-banner-heading"], div[class*="Notification_notification-banner-grid-item-text"] > span') }
    get notificationContent() { return $('[data-testid="notification-banner-paper-container"]') }
    get notificationTitle() { return $('div[class*="Notification_notification-banner-grid-item-text"] > span') }
    get notificationBtn() { return $('div[class*="Notification_notification-banner-grid-item-text"] a') }
    get notificationBtnText() { return $('div[class*="Notification_notification-banner-grid-item-text"] a > span') }
    get notificationCloseBtn() { return $('div[class*="Notification_notification-banner-close-icon"]') }
    get arNotificationTitle() { return $(`//*[@data-testid="notification-banner-paper-container" and contains(.,'${this.arSettlementNotificationBannerContent.title}')]`) }

    //Styling
    get inFlightNotificationBgCss() { return 'rgb(247, 208, 94)' }
    get settlementNotificationBgCss() { return 'rgb(203, 0, 14)' }

    //APL Content
    get phoneNumber() { return '(833) 435-2020' }
    get aplNotificationBannerContent() {
        return {
            title: 'Call us to complete your Personal Loan Application',
            btnText: `Call ${this.phoneNumber}`,
            href: `tel:${this.phoneNumber}`,
        }
    }

    //AHL Content
    get ahlNotificationBannerContent() {
        return {
            title: 'Now is a good time to complete your Home Equity Loan Application.',
            newBtnText: 'Continue application'
        }
    }

    get arSettlementNotificationBannerContent() {
        return {
            title: 'A settlement offer needs your approval quickly.',
            newBtnText: 'View settlement'
        }
    }

    //Methods
    //This method will verify only APL so far. We are not able to test AHL (Member) user
    async isDisplayed() {
        await this.notificationTitleContainer.waitForExist()
        await this.notificationTitleContainer.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.notificationTitleContainer.waitForExist({ reverse: true })
    }

    async verifyAplNotificationContent() {
        await this.isDisplayed()
        await this.notificationTitle.validateText(this.aplNotificationBannerContent.title)
        await this.notificationBtnText.validateText(this.aplNotificationBannerContent.btnText)
        await this.notificationBtn.validateHref(this.aplNotificationBannerContent.href)
    }

    async verifyAhlNotificationContent() {
        await this.isDisplayed()
        await this.notificationTitle.validateText(this.ahlNotificationBannerContent.title)
        await this.notificationBtnText.validateText(this.ahlNotificationBannerContent.newBtnText)
    }

    async verifyArSettlementNotificationBannerContent() {
        await this.isDisplayed()
        await this.notificationTitle.validateText(this.arSettlementNotificationBannerContent.title)
        await this.notificationBtnText.validateText(this.arSettlementNotificationBannerContent.newBtnText)
    }

    async verifyInFlightNotificationStyling() {
        await this.isDisplayed()
        await browser.addStep('Validating inflight notification is yellow', (await cssUtils.getBackgroundImageStyle(await this.notificationContent)).includes(this.inFlightNotificationBgCss))
    }

    async verifySettlementNotificationStyling() {
        await this.isDisplayed()
        await browser.addStep('Validating settlement notification is red', (await cssUtils.getBackgroundImageStyle(await this.notificationContent)).includes(this.settlementNotificationBgCss))
    }

    async verifyArSettlementNotificationLink() {
        await this.isDisplayed()
        await this.notificationBtn.click()
        const AchieveResolutionDashboardAlertsPage = require('../../../external_sites/ar_dashboard/ar_dashboard_alerts_page')
        return new AchieveResolutionDashboardAlertsPage
    }

    async verifyArSettlementNotificationIsNotVisible() {
        await this.arNotificationTitle.isExisting({ reverse: true })
    }

    async closeNotification() {
        await this.isDisplayed()
        await this.notificationCloseBtn.waitForClickable()
        await this.notificationCloseBtn.click()
        await this.isNotDisplayed()
    }
}

module.exports = NotificationSectionPage