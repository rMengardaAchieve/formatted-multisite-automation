/**
 * @author drodriguezFDR
 * @date 09-23-2022
*/
const utils = require('../../utils/utils.js')
const AchieveBasePage = require('../achieve_base_page.js')
const NavigationPage = require('./main/shared_components/navigation.js')
const SignInErrorModal = require('./main/shared_components/signin_error_modal.js')
const SomethingWentWrongModal = require('./main/shared_components/something_went_wrong_modal.js')
const SharedAuthElementsPage = require('./main/shared_components/shared_auth_elements.js')

const WEBVIEW = 'WEBVIEW'
const BS_WEB_CONTEXT = 'CHROMIUM'
const NATIVE_VIEW = 'NATIVE_APP'

class AcxAuthBasePage extends AchieveBasePage {

    get acxAuthRepoName() { return 'Achieve-Auth Web' }
    get pagePath() { return utils.isAchieveExecution() ? '/signin' : '/login' }
    get getCanonicalTag() { return $('head > link[rel=canonical]') }
    get removedParameters() { return ['silentsignin'] }
    get titleStructure() { return '| Achieve' }

    constructor() {
        super()
        this.navigationPage = new NavigationPage()
        this.signInErrorModal = new SignInErrorModal()
        this.somethingWentWrongModal = new SomethingWentWrongModal()
        this.sharedAuthElements = new SharedAuthElementsPage()
    }

    //Tracking Events
    getCommonApplicationDataWithFlowEvent({ pageTitle, pageName, pagePath }) {
        return { ...this.getCommonApplicationDataWithoutFlowEvent({ pageTitle, pageName, pagePath }), ...{ 'flow_event': 'Lead CTA Click' } }
    }

    getCommonApplicationDataWithoutFlowEvent({ pageTitle, pageName, pagePath }) {
        return {
            'page_name': `${this.acxAuthRepoName} | ${pageName}`,
            'application_version': `${this.acxAuthRepoName} | ${utils.getEnvFixedCapitalized()}`,
            'page_title': pageTitle,
            'page_path': `${this.acxAuthRepoName} | ${pagePath}`,
            'page_url': this.baseUrl + pagePath.toLowerCase()
        }
    }

    //Mobile
    /** Function created to generate the selectors for android and IOS
     *  selector = resource-id for android / accessibility id for iOS
     *  We are using xpath while we figured out why finding
     *  elements by id is not working in android
    */
    getMobileSelector(selector) {
        if (browser.isAndroid) return `//*[@resource-id='${selector}']`
        return `~${selector}`
    }

    getMobileSelectorByText(text) {
        if (browser.isAndroid) return `//android.widget.TextView[@text="${text}"]]`
        return `~${text}`
    }

    async closeAndReOpenMobileApp() {
        await driver.closeApp()
        await driver.launchApp()
    }

    async switchToWebView() {
        if (browser.isMobile && (this.currentContext == undefined || this.currentContext == NATIVE_VIEW)) {

            await browser.waitUntil(async () => {
                const contexts = await browser.getContexts()
                let found = false
                for (const context of contexts) {
                    if (context.includes(WEBVIEW) || context.includes(BS_WEB_CONTEXT)) {
                        found = true
                        await browser.switchContext(context)
                        this.currentContext = context
                    }
                }
                return found
            }, { timeoutMsg: 'WEBVIEW did not appear!' })
        }
    }

    async switchToNativeView() {
        if (browser.isMobile && (this.currentContext == undefined || this.currentContext != NATIVE_VIEW)) await browser.switchContext(NATIVE_VIEW)
    }
}

module.exports = AcxAuthBasePage