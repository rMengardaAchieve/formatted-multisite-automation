/**
 * @author drodriguezFDR
 * @date 12-04-2023
*/

const AcxMemberDashboardBasePage = require('../acx_member_dashboard_base_page')
const { loanTypes } = require('../../../../data/acx_dashboard/achieve/dashboard_data')
const { overviewApiInfo } = require('../../../../data/acx_dashboard/achieve/dashboard_api_data.js')
const { notifications } = require('../../../../data/acx_dashboard/achieve/dashboard_api_data.js').overviewApiInfo

class DashboardProductsPage extends AcxMemberDashboardBasePage {

    get pagePath() { return `${super.pagePath}/products` }

    constructor(email) {
        super(email)
        //The following instances were moved to Base page. Offers will consume some methods
        //arMemmberCard, aplMemberCard , ahlMemBerCard, notificationBannerSection
    }

    async isNotDisplayed() {
        await this.notificationBannerSection.isNotDisplayed()
        await this.aplMemberCard.isNotDisplayed()
        await this.arMemberCard.isNotDisplayed()
        await this.ahlMemberCard.isNotDisplayed()
        await browser.addStep('Validating product page is not displayed', !(await browser.getUrl()).includes(this.pagePath))
    }

    //ACHIEVE PERSONAL LOAN (APL)
    async verifyAplNotificationBanner() {
        await this.notificationBannerSection.verifyAplNotificationContent()
        await this.notificationBannerSection.verifyInFlightNotificationStyling()
    }

    async verifyNotificationClose() {
        await this.notificationBannerSection.closeNotification()
        await browser.refresh()
        await this.notificationBannerSection.isDisplayed()
    }

    async verifyAplMemberCardContent(loanInfo = {}) {
        this.logger.log('verifyAplMemberCardContent | Verifying APL Member - Card content')
        await this.aplMemberCard.verifyCardContent(loanInfo)
        return this.aplMemberCard.goToDashboard()
    }

    async verifyFplusMemberCardContent() {
        await this.aplMemberCard.verifyFplusCardContent()
        return this.aplMemberCard.goToDashboard()
    }

    //ACHIEVE HOME LOANS (AHL)
    async verifyAhlMemberCardContent() {
        await this.ahlMemberCard.verifyCardContent()
    }

    async verifyAhlNotificationBanner() {
        await this.notificationBannerSection.verifyAhlNotificationContent()
        await this.notificationBannerSection.verifyInFlightNotificationStyling()
    }

    async verifyAhlMemberCard() {
        await this.ahlMemberCard.verifyCardContent()
        return this.ahlMemberCard.goToDashboard()
    }

    //ACHIEVE RESOLUTION (AR)
    async verifyArMemberCardContent(arLoanInfo) {
        this.logger.log('verifyArMemberCardContent | Verifying AR Card content')
        await this.arMemberCard.verifyCardContent(arLoanInfo)
        return this.arMemberCard.goToDashboard()
    }

    async verifyArSettlementNotificationBanner() {
        await this.notificationBannerSection.verifyArSettlementNotificationBannerContent()
        return await this.notificationBannerSection.verifyArSettlementNotificationLink()
    }

    async verifyArSettlementNotificationBannerIsNotVisible() {
        await this.notificationBannerSection.verifyArSettlementNotificationIsNotVisible()
    }

    //SSR BE Information
    async getNotificationInfoByLoanType(loanType) {
        switch (loanType) {
            case loanTypes.apl.fplus:
                return notifications.apl
            case loanTypes.apl.cplus:
                return notifications.apl
            case loanTypes.ahl.ahl:
                return notifications.ahl
            case loanTypes.ar.ar:
                return notifications.ar
            default:
                throw new Error('getNotificationInfoByLoanType | Invalid loan type')
        }
    }

    async verifyUserInformationOnNextJSData({ loanType, userSSRInfo }, overrideProductKeys = null) {
        if (userSSRInfo.card) {
            await this.verifySsrInfoInProducts(loanType, overrideProductKeys)
        }
        if (userSSRInfo.notification) {
            await this.verifySsrInfoInNotification(loanType, true)
        } else {
            await this.verifySsrInfoInNotification(loanType, false)
        }
    }

    async verifySsrInfoInProducts(loanType, overrideProductKeys = null) {
        let userInfo = (await this.getLoansInformation()).overviewApi.products
        let expectedProduct
        if (loanType == 'fplus' || loanType == 'cplus') {
            expectedProduct = JSON.parse(JSON.stringify(overviewApiInfo.products[loanTypes.apl.apl]).replace(/\${productType}/g, loanType))
        } else {
            expectedProduct = overviewApiInfo.products[loanType]
        }

        //Preparing expectedProduct
        if (overrideProductKeys != null) expectedProduct = await this.prepareProductInteractionObject(expectedProduct, overrideProductKeys)

        //Data logs
        this.logger.log('verifySsrInfoInProducts | Comparing objects')
        this.logger.log(JSON.stringify(userInfo))
        this.logger.log(JSON.stringify(expectedProduct))

        //Verifying BE info
        let found = userInfo.find(obj => JSON.stringify(obj) == JSON.stringify(expectedProduct))
        await browser.addStep(`verifySsrInfoInProducts | Verifying ${loanType} exists on SSR-Products object`, found !== undefined)
    }

    async verifySsrInfoInNotification(loanType, hasNotification) {
        let notificationInfo
        if (hasNotification) notificationInfo = await this.getNotificationInfoByLoanType(loanType)
        let userInfo = (await this.getLoansInformation()).overviewApi.notification
        let found

        if (notificationInfo) {
            if (loanType == 'ahl') {
                notificationInfo.url = notificationInfo.url + (userInfo.url).split('?')[1]
                this.logger.log(JSON.stringify(userInfo))
                this.logger.log(JSON.stringify(notificationInfo))
                found = JSON.stringify(userInfo) == JSON.stringify(notificationInfo)
            } else {
                found = JSON.stringify(userInfo) == JSON.stringify(notificationInfo)
            }

            await browser.addStep(`verifySsrInfoInNotification | Verifying notification for ${loanType} exists on SSR-Notifications object`, found !== undefined)
        } else {
            await browser.addStep(`verifySsrInfoInNotification | Verifying notification for ${loanType} is empty on SSR-Notifications object`, JSON.stringify(userInfo) == '{}')
        }

    }

    async prepareProductInteractionObject(expectedInteraction, overrideProductKeys) {
        let finalInteraction = {}

        for (let [key, value] of Object.entries(expectedInteraction)) {
            if (value.includes('${')) {
                this.logger.log(value.match(/\${(.*?)}/)[1])
                value = overrideProductKeys[(value.match(/\${(.*?)}/))[1]]
            }
            finalInteraction[key] = value
        }

        return finalInteraction
    }

}

module.exports = DashboardProductsPage