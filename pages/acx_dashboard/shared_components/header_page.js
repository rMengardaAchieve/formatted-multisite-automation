/**
 * @author drodriguezFDR
 * @date 12-07-2022
*/
const HomePage = require('../../dotcom/home_v2/home_v2_page')
const AchieveBasePage = require('../../achieve_base_page.js')
const utils = require('../../../utils/utils.js')
const eventHorizonUtil = require('../../../utils/event_horizon.js')
const argv = require('yargs').argv

class DashHeaderSectionPage extends AchieveBasePage {

    constructor(siteInfo, email) {
        super()
        this.siteInfo = siteInfo
        this.email = email
    }

    get mobileHeaderBreakpoint() { return 1024 }

    get userVisibilityItems() { return $('[data-testid="main-nav-item-offers"], [data-testid="main-nav-item-profile"]') }
    get mobileToggleItem() { return $('[data-testid="mobile-nav-open-button"]') }

    //Profile
    get profileNavItemContainerLocator() { return '[data-testid="main-nav-item-profile"]' } //Need to keep locator on text for JS execute
    get profileNavItemContainer() { return $(this.profileNavItemContainerLocator) }
    get profileNavItem() { return $('[data-testid="main-nav-item-profile"] a span') }
    get changePassNavItem() { return $('[data-testid="sub-nav-item-change-password"]') }

    get menuTitle_Desktop() { return $('[class*="Navigation_menu-title-container"] > div') }
    get changePassNavItem_Mobile() { return $('[data-testid="sub-nav-item-change-password"] > a') }
    get logoutNavItem() { return $('[data-testid="sub-nav-item-signout"]') }
    get logoutNavItem_Mobile() { return $('[data-testid="sub-nav-item-signout"] > a') }

    //Header content
    getProfileHeaderLabelContent(firstname) {
        if (utils.getEnvFixed() == 'prod') {
            return `${firstname}${this.profileLabelContent}`
        } else {
            return `${utils.capitalizeString(firstname)}${this.profileLabelContent}`
        }
    }
    get profileLabelContent() { return '\'s Profile' }
    get changePasswordContent() { return 'Change Password' }
    get logoutContent() { return 'Sign out' }

    //Tracking events
    get getProductPage() { return 'Products' }
    get ehTrackingPageData() {
        return {
            pageTitle: this.getProductPage,
            pageName: this.getProductPage,
            pagePath: this.getProductPage,
            repoName: this.siteInfo.acxDashboardRepoName
        }
    }

    getEhChangePassMegaMenuClickTracking() {
        return {
            'application': `${this.siteInfo.acxDashboardRepoName}`,
            'application_data': {
                ...this.getCommonApplicationData(this.ehTrackingPageData), ...{
                    //'flow_step_name': 'undefined | Products: Header SubNav Click'
                }
            },
            'event_action': 'click',
            'event_name': `${this.siteInfo.acxDashboardRepoName}| Products - Header SubNav Click`,
        }
    }

    //Methods
    async goToLogoutItem() {
        if (await this.isDesktop()) {
            await this.logoutNavItem.click()
            await this.logoutNavItem.waitForDisplayed({ reverse: true, timeout: 35000 })
        } else {
            await this.logoutNavItem_Mobile.waitForClickable()
            await this.logoutNavItem_Mobile.click()
            await this.logoutNavItem_Mobile.waitForDisplayed({ reverse: true, timeout: 35000 })
        }
    }

    async goToChangePasswordItem() {
        await this.isDesktop() ? await this.changePassNavItem.click() : this.changePassNavItem_Mobile.click()
    }

    async isDesktop() {
        return (await browser.getWindowSize()).width >= this.mobileHeaderBreakpoint
    }

    async isDisplayed() {
        if (((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024)) {
            await this.isDisplayedForDesktop()
        } else {
            await this.isDisplayedForMobile()
        }
    }

    async headerNavIsNotDisplayed() {
        await this.profileNavItemContainer.waitForDisplayed({ reverse: true })
        await this.mobileToggleItem.waitForDisplayed({ reverse: true })
    }

    async isDisplayedForDesktop() {
        await this.userVisibilityItems.waitForExist({ timeout: 45000 }) //Increased timeout for browserstack network issue
        await this.userVisibilityItems.waitForDisplayed()
    }

    async isDisplayedForMobile() {
        await this.mobileToggleItem.waitForExist({ timeout: 55000 }) //Increased timeout for browserstack network issue
        await this.mobileToggleItem.waitForDisplayed()
        //Fix for loading time. Need to define Achieve version
        await browser.waitUntil(async () => {
            return await this.logoutNavItem.isExisting() || await this.logoutNavItem.isExisting()
        })
    }

    async doProfileMenuHoverIfRequired() {
        if (await this.isDesktop()) {
            this.logger.log('doProfileMenuHoverIfRequired | Is desktop = true')
            await (await this.profileNavItem).moveTo()
            //Fix for Safari desktop browsers
            if (argv.platform !== undefined && ((argv.platform).toLowerCase().includes('safari'))) {
                this.logger.log('doProfileMenuHoverIfRequired | Is safari. Setting Navbar data-active attribute as true')
                await browser.execute(`document.querySelector('${this.profileNavItemContainerLocator}').setAttribute('data-active', 'true')`)
            }
        } else {
            this.logger.log('doProfileMenuHoverIfRequired | Is desktop = false')
        }
    }

    async doLogout(needsInstance = true, isGoingToPublicSite = true) {
        this.logger.log('doLogout | Doing logout')
        await this.openMobileMenuIfClosed()
        await this.doProfileMenuHoverIfRequired()
        await this.goToLogoutItem()

        if (needsInstance && isGoingToPublicSite) {
            return new HomePage()
        } else if (needsInstance && !isGoingToPublicSite) {
            const SignInPage = require('../../acx_auth/main/sign_in/sign_in_page.js')
            return new SignInPage() //Optional parameter because in most cases, SignIn page is already instanced
        }
    }

    async doLogoutAndGoToSignIn(needsInstance = true) {
        this.logger.log('doLogout | Doing logout')
        await this.openMobileMenuIfClosed()
        await this.doProfileMenuHoverIfRequired()
        await this.goToLogoutItem()
        if (needsInstance) {
            const SignInPage = require('../../acx_auth/main/sign_in/sign_in_page.js')
            return new SignInPage() //Optional parameter because in most cases, SignIn page is already instanced
        }
    }

    async openMobileMenuIfClosed() {
        if (await (await this.mobileToggleItem).isClickable()) {
            this.logger.log('openMobileMenuIfClosed | Toggle mobile is visible. Opening mobile menu')
            await this.mobileToggleItem.click()
        } else {
            this.logger.log('openMobileMenuIfClosed | Toggle mobile is not visible or is not clickable.')
        }
    }

    async openProfileTabIfNeeded() {
        if (!await (await this.changePassNavItem).isDisplayed()) {
            this.logger.log('openProfileTabIfNeeded | Profile tab needs to be opened. Clicking on tab section')
            await (await this.profileNavItem).jsClick()
        }
    }

    async goToChangePasswordModal() {
        this.logger.log('goToChangePasswordModal | Going to Change password modal')
        await this.openMobileMenuIfClosed()
        await this.doProfileMenuHoverIfRequired()

        //Clicking on Change Password
        await this.changePassNavItem.waitForDisplayed()
        await this.changePassNavItem.waitForClickable()
        await browser.pause(1000) //Wait for transition that cannot be fixed by waitForClickable

        await this.goToChangePasswordItem()
    }

    async validateHeaderContentForPasswordUsers(firstname) {
        await this.prepareHeader()
        await this.changePassNavItem.waitForDisplayed()
        await this.validateHeaderContent(firstname, true)
    }

    async validateHeaderContentForPasswordlessUsers(firstname) {
        await this.prepareHeader()
        await this.validateHeaderContent(firstname, false)
        await this.changePassNavItem.waitForExist({ reverse: true })
    }

    async prepareHeader() {
        this.logger.log('goToChangePasswordModal | Going to Change password modal')
        await this.openMobileMenuIfClosed()
        await this.doProfileMenuHoverIfRequired()
    }

    async validateHeaderContent(firstname, hasPassword = true) {
        if (await this.isDesktop()) {
            await this.menuTitle_Desktop.waitForDisplayed()
            await this.menuTitle_Desktop.validateText(this.getProfileHeaderLabelContent(firstname))
            await this.logoutNavItem.validateText(this.logoutContent)
            if (hasPassword) await this.changePassNavItem.validateText(this.changePasswordContent)

        } else {
            await this.logoutNavItem_Mobile.waitForDisplayed()
            await this.logoutNavItem_Mobile.validateText(this.logoutContent)
            if (hasPassword) await this.changePassNavItem_Mobile.validateText(this.changePasswordContent)
        }
    }

    async verifyChangePasswordHeaderTracking() {
        await this.validateEHTrackingOnForm()
    }

    async validateEHTrackingOnForm() {
        await browser.pause(2000) //Interceptor is not recognizing click event. Looks like was not initialized

        //Verifying field click tracking
        await this.validateTracking(this.getEhChangePassMegaMenuClickTracking(), true)
    }

    async validateIdsFromTracking(idBaseline) {
        idBaseline = await eventHorizonUtil.buildIdsObject(idBaseline, this.email)
        await this.goToChangePasswordModal()
        await this.validateTracking({ ...{ event_name: this.getEhChangePassMegaMenuClickTracking().event_name }, ...{ ids: idBaseline } }, true)
    }

}

module.exports = DashHeaderSectionPage