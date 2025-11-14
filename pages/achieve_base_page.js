/**
 * @author drodriguezFDR
 * @date 09-23-2022
 */

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const cssHexProperties = ['color', 'background-color']
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const urlData = require('../data/url_data.js')
const utils = require('../utils/utils.js')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const eventHorizonUtil = require('../utils/event_horizon.js')

class AchieveBasePage extends BasePage {

    constructor() {
        super()
    }
    //Base urls
    get baseUrl() { return urlData.brand[utils.getBrandConfig()][environmentUtil.getEnvironment()] }
    get achieveBaseUrl() { return urlData.brand.achieve[environmentUtil.getEnvironment()] }
    get fdrBaseUrl() { return urlData.brand.fdr[environmentUtil.getEnvironment()] }
    get baseResetPassUrl() { return (urlData.brand.achieve['login_' + environmentUtil.getEnvironment()]).slice(0, -1) }
    get baseProdUrl() { return urlData.brand.achieve['prod'] }
    get baseProdUrlWithoutSlash() { return (urlData.brand.achieve['prod']).slice(0, -1) }

    async setDefaultBrowserSize(width = 1600, height = 1080) {
        await browser.setWindowSize(width, height)
    }

    async navigate(overrideUrl = null) {
        await this.setDefaultBrowserSize()
        if (overrideUrl == null) {
            this.logger.log('Navigating to ' + this.baseUrl + this.pagePath)
            await browser.url(this.baseUrl + this.pagePath)
        } else {
            this.logger.log('Navigating to ' + overrideUrl)
            await browser.url(overrideUrl)
        }
        await browser.waitForPageToLoad()
    }

    async navigateAddingQueryParameter(parameters) {
        await this.setDefaultBrowserSize()
        this.logger.log(`Navigating to: ${this.baseUrl}${this.pagePath}${parameters}`)
        await browser.url(this.baseUrl + this.pagePath + parameters)
        await browser.waitForPageToLoad()
    }

    /**
     * This Method will navigate to the page path skipping default experiment
     * @param {Boolean} setBannerCookie true as default. Will skip the cookies consent banner
     */
    async navigateWithoutExperiments(setBannerCookie = true) {
        await this.setDefaultBrowserSize()
        const pagePath = this.baseUrl + this.pagePath
        this.logger.log('Navigating to ' + pagePath)
        await browser.url(pagePath)
        await browser.waitForPageToLoad()

        // Set cookie to remove the display of the tcb banner
        if (setBannerCookie) await this.setCookieBypass()
    }

    get baseUrlWithoutSlash() {
        if (utils.isAchieveExecution()) {
            return (this.achieveBaseUrl).slice(0, -1)
        } else {
            return (this.fdrBaseUrl).slice(0, -1)
        }
    }

    get getAllH1() { return $$('//h1') }
    get getCanonicalTag() { return $('link[rel=canonical]') }

    get cssBreakpoints() {
        return {
            width768: 768,
            width900: 900,
            width1024: 1024,
            width1280: 1280,
            width1440: 1440,
            width1920: 1920
        }
    }

    /**
     * 
     * @param {*} element 
     * @param {Array} expectedProp 
     * @returns 
     */
    async getMultipleCSSProperties(element, expectedProp) {
        let values = {}
        for (const prop of expectedProp) {
            let result = await element.getCSSProperty(prop)
            if (cssHexProperties.includes(prop)) {
                Object.assign(values, { [prop]: result.parsed.hex })
            } else {
                Object.assign(values, { [prop]: result.parsed.string })
            }
        }
        return values
    }

    async getErrorStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['color']))
    }

    async getFontStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['color', 'font-size', 'font-weight', 'font-family']))
    }

    async getBackgroundStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['background-color']))

    }

    async runAccessibilityTest(testname) {
        const reportContent = await browser.buildAdaReport({
            fileName: `${testname}.json`,
            options: { browser: await browser.getPuppeteer() }
        })

        this.logger.log(`Accessibility test results for "${testname}":´\n ${JSON.stringify(reportContent)}`)
        expect(reportContent.issues).toHaveLength(0)

    }

    async verifyUniqueH1Tag(unique = true) {
        if (unique) {
            await browser.addStep('Validating unique h1 in the page', await (await this.getAllH1).length == 1)
        } else {
            await browser.addStep('Validating at least 1 h1 in the page', await (await this.getAllH1).length >= 1)
        }
    }

    async verifyMetaTitle(expectedTitle) {
        this.logger.log(`Verifying Expected Title: ${expectedTitle}. Current title: ${await browser.getTitle()}`)
        await browser.addStep('Validating page title', await browser.getTitle() == expectedTitle)
    }

    async verifyMetaCanonical(expectedUrl) {
        await browser.addStep('Validating Canonical rel attribute', await (await this.getCanonicalTag).getAttribute('rel') == 'canonical')
        let canonicalHref = await (await this.getCanonicalTag).getAttribute('href')
        if (canonicalHref.charAt(canonicalHref.length - 1) != '/') canonicalHref += '/'
        if (expectedUrl.charAt(expectedUrl.length - 1) != '/') expectedUrl += '/'
        await browser.addStep('Validating Canonical href attribute', canonicalHref == expectedUrl)
    }

    /**
     * @param {Number} index from WindowHandles Array[]
     */
    async goToBrowserTab(index) {
        await browser.waitUntil(
            async () => {
                const handles = await browser.getWindowHandles()
                return handles.length > index
            },
            {
                timeoutMsg: 'Waiting for tab to open timed out'
            }
        )

        const handles = await browser.getWindowHandles()
        this.logger.log(`Switching to tab ${index} - ${handles[index]}`)
        await browser.switchToWindow(handles[index])
    }

    async waitForBrowserTabs(quantity) {
        return await browser.waitUntil(async function () {
            return ((await browser.getWindowHandles()).length) == quantity
        }, {
            interval: 1000,
            timeoutMsg: `Expected ${quantity} of tabs but got ${(await browser.getWindowHandles()).length}!!`
        })
    }

    isMobileDevice() {
        this.logger.log('isMobileDevice | ' + (browser.capabilities.automationName !== 'undefined'))
        return browser.capabilities.automationName !== 'undefined'
    }

    /*
    - Method to reset the intercept service. Needed if browser change the url or gets a redirection (Newer events will not found by interceptor).
    - Disable Interceptor will purge previous requests 
        @waitForStart: As default we are not going to wait for start. But if event is triggered very fast after setup, the event was not catch by interceptor (even using waitUntil)  
    */
    async resetInterceptor(waitForStart = false) {
        this.logger.log('resetInterceptor | Resetting the intercept service. Wait needed = ' + waitForStart)
        await browser.disableInterceptor()
        await browser.setupInterceptor()
        if (waitForStart) await browser.pause(2500)
    }

    getCommonApplicationData({ pageTitle, pageName, pagePath, repoName }) {
        return {
            'page_name': `${repoName} | ${pageName}`,
            'application_version': `${repoName} | ${utils.getEnvFixedCapitalized()}`,
            'page_title': pageTitle,
            'page_path': `${repoName} | ${pagePath}`,
            'page_url': this.baseUrl + pagePath.toLowerCase(),
            'full_page_url': this.baseUrl + pagePath.toLowerCase()
        }
    }

    async validateTracking(expectedObject, includePendingRequest = true, skipKeys = []) {
        this.logger.log('************* EXPECTED TRACKING OBJECT *************')
        this.logger.log(expectedObject)
        this.logger.log('****************************************************')
        let request = await eventHorizonUtil.getTrackingEventByEvent(expectedObject.event_name, includePendingRequest)

        for (const key in expectedObject) {
            if (typeof expectedObject[key] === 'object') {
                for (const key2 in expectedObject[key]) {
                    if (!skipKeys.includes(key2)) {
                        this.logger.log(`Request data: ${request[key][key2]}. To be equal: ${expectedObject[key][key2]}`)
                        await browser.addStep(`Verifying key [${key}][${key2}]: `, request[key][key2] == expectedObject[key][key2])
                    } else {
                        this.logger.log(key2 + ' skipped')
                    }
                }
            } else {
                await browser.addStep(`Verifying key [${key}]: `, request[key] == expectedObject[key])
            }
        }
    }

    //PERFORMANCE METHODS
    async initializePerformanceAudit({ networkThrottling = 'Wifi', cacheEnabled = true, cpuThrottling = 0, formFactor = 'desktop', goToUrl } = {}) {
        this.logger.log(`initializePerformanceAudit | Initializing audit for deviceType = ${formFactor}`)

        await browser.enablePerformanceAudits({
            'networkThrottling': networkThrottling,
            'cpuThrottling': cpuThrottling,
            'cacheEnabled': cacheEnabled,
            'formFactor': formFactor
        })

        if (goToUrl == undefined) {
            this.logger.log(`initializePerformanceAudit | Going to current url: ${await browser.getUrl()}`)
            await browser.url(await browser.getUrl())
        } else {
            this.logger.log(`initializePerformanceAudit | Going to url ${goToUrl}`)
            await browser.url(goToUrl)
        }
    }
    /**
     * Reminder: We need to initialize the performance audits on beforeMethod (await browser.enablePerformanceAudits())
     */
    async getPagePerformanceScore() {
        let score = (await browser.getPerformanceScore()) * 100
        this.logger.log(`getPerformanceScore | Page score is: ${score}`)
        return score
    }

    /**
     * To get the performance score we need to initialize the service on before with await browser.enablePerformanceAudits().
     * Also we need to add an after method to disable performance audits await browser.disablePerformanceAudits()
     */
    async verifyPerformanceScore(pagePath = 'unknown', minScore) {
        let pageScore = await this.getPagePerformanceScore()
        await browser.addStep(`"${pagePath} page score is >= ${pageScore}. Minimum acceptable score: ${minScore}`, pageScore >= minScore)
    }

    async validateUrlParametersAreNotPresent(expectedParams = [], currentUrlParams = null) {
        if (currentUrlParams == null) {
            currentUrlParams = await this.getParametersFromStringUrl()
        }

        for (const entry of expectedParams) {
            await browser.addStep(`Validating parameter "${(entry.split(':'))[0]}" is not present on url`, !currentUrlParams.includes(entry))
        }
    }

    // Expected params must be sent as array. Array example is retrieved by getParametersFromStringUrl()
    // If expectedParams is null then we are going to verify no parameters on url
    //Array (3): ['url: https://achieveloans.stg.lndgcp.com/portal', 'silentsignin: true', 'utm_source: qa_test']
    async validateUrlParameters(expectedParams = [], currentUrlParams = null, skipExpectedParams = []) {
        await this.waitForPageToLoad()
        this.logger.log(`New page after Logo: ${await browser.getUrl()}`)
        if (expectedParams != null) {
            if (currentUrlParams == null) {
                currentUrlParams = await this.getParametersFromStringUrl()
            }

            //Getting current parameters
            this.logger.log('Validating parameters. Expected parameters:    ' + expectedParams)
            this.logger.log('Validating parameters. Current url parameters: ' + currentUrlParams)
            this.logger.log('Validating parameters. Skip parameters:        ' + skipExpectedParams)
            for (const entry of expectedParams) {
                if (!skipExpectedParams.includes((entry.split(':'))[0])) {
                    await browser.addStep(`Validating parameter "${(entry.split(':'))[0]}" is present on url`, currentUrlParams.includes(entry))
                } else {
                    this.logger.log(entry + ': skipped')
                }
            }
        } else {
            this.logger.log('validateUrlParameters | Expected parameters is null. Validating url doesn\'t have any parameter')
            currentUrlParams = await this.getParametersFromStringUrl()
            await browser.addStep('validateUrlParameters | Verifying the url does not have query parameters', currentUrlParams.length == 0)
        }

    }

    async getStringUrlParameters() {
        if ((await (browser.getUrl())).includes('?')) {
            return ((await (browser.getUrl())).split('?'))[1]
        } else {
            return ''
        }
    }

    /**
     * 
     * @param {String} stringUrl. Optional. Null as default
     * @param {Boolean} ignoreRemovedParams
     * @returns 
     */
    async getParametersFromStringUrl(stringUrl = null, ignoreRemovedParams = false) {
        if (stringUrl == null) stringUrl = await this.getStringUrlParameters()
        const expectedParams = (new URLSearchParams(stringUrl)).entries()
        let parametersHelper = []

        for (let entry of expectedParams) {
            if (ignoreRemovedParams) {
                if (!(this.removedParameters).includes(entry[0])) parametersHelper.push(`${entry[0]}: ${entry[1]}`)
            } else {
                // Sanity anchor
                entry[1] = entry[1].replace(/[%#].*$/, '')
                parametersHelper.push(`${entry[0]}: ${entry[1]}`)
            }
        }

        return parametersHelper
    }

    async getParameterFromUrl(paramKey) {
        return (new URLSearchParams(await this.getStringUrlParameters())).get(paramKey)
    }

    /**
     * 
     * @param {*} hasCanonical = true as default. Private pages doesn't have it so we are going to skip it
     */
    async validatePageStructure(hasCanonical = true) {
        if (hasCanonical) {
            await this.verifyMetaCanonical(this.pageInfo.canonical) //pageInfo must be added on each Page
        } else {
            await this.getCanonicalTag.waitForExist({ reverse: true })
        }
        await this.verifyMetaTitle(this.pageInfo.title)
    }

    //Email accounts
    async deleteMailosaurEmail(emailId) {
        await mailosaurService.deleteEmail(emailId)
    }

    async getEmailFromMailosaur(email, subject, isIncomingEmail = true, deleteEmail = false) {
        const serverId = email.split('@').pop().split('.')[0]
        let emailInfo
        if (isIncomingEmail) {
            emailInfo = await mailosaurService.getIncomingMessage(email, subject, serverId, 20000, 6)
        } else {
            emailInfo = await mailosaurService.getMessage(email, subject, serverId, true)
        }

        if (deleteEmail) {
            await this.deleteMailosaurEmail(emailInfo.id)
        }
        return emailInfo
    }

    async getEmailContent(email, subject, isIncomingEmail = true) {
        this.logger.log(`getEmailContent | Getting email from mailosaur: ${email} - ${subject} - isIncomingEmail = ${isIncomingEmail}`)
        return (await this.getEmailFromMailosaur(email, subject, isIncomingEmail)).html.body
    }

    async verifyEmailIsNotPresent(email, subject) {
        const emailContent = await this.getEmailFromMailosaur(email, subject, false)
        await browser.addStep(`Verifying email: ${email} didn't get an email with subject: ${subject}`, emailContent == undefined)
    }

    removeEmailStyling(emailContent, filterByTitle) {
        let bodySanity = emailContent.replace(/(<([^>]+)>)/ig, '') //Removing HTML tags
        bodySanity = bodySanity.substring(bodySanity.indexOf(filterByTitle)) //Removing CSS styling
        return (bodySanity.split(/\s{2,}/)).filter(elm => elm) //Removing additional spacing for email format and empty value
    }

    /**
     * @returns Helper method to return the current method name
     */
    getCurrentFunctionName() {
        const err = new Error()
        const stackLines = err.stack.split('\n')
        const callerLine = stackLines[2] || ''
        const match = callerLine.match(/at (.+?) \(/)
        return match ? match[1] : 'unknown'
    }

}

module.exports = AchieveBasePage