/**
 * @author drodriguezFDR
 * @date 12-28-2022
*/
const AchieveBasePage = require('../achieve_base_page.js')
const ChangePassModalPage = require('./shared_components/change_pass_modal.js')
const HeaderSectionPage = require('./shared_components/header_page.js')
const FooterSectionPage = require('./shared_components/footer_page.js')
const WelcomeSectionPage = require('./shared_components/welcome_section_page.js')
const utils = require('../../utils/utils.js')

class AcxDashboardBasePage extends AchieveBasePage {

    get pagePath() { return utils.isAchieveExecution() ? '/dashboard' : '/dashboard/my' }
    get siteInfo() { return { appRootPath: '/dashboard', pagePath: this.appRootPath, acxDashboardRepoName: 'Achieve-Member Experience' } }
    get nextJsData() { return $('script[id=__NEXT_DATA__]') }
    get titleSuffix() { return utils.isAchieveExecution() ? ' | Achieve' : ' | Freedom Debt Relief' }

    constructor(email) {
        super()
        this.email = email
        this.headerSection = new HeaderSectionPage(this.siteInfo, email)
        this.footerSection = new FooterSectionPage(this.siteInfo)
        this.welcomeSection = new WelcomeSectionPage()

        //Shared Components
        this.changePasswordModal = new ChangePassModalPage(email, this.siteInfo)
        this.changePasswordModal = new ChangePassModalPage(email, this.siteInfo)
    }

    //METHODS
    getDashboardUrl() {
        return this.baseUrlWithoutSlash + this.pagePath
    }

    async isDisplayed() {
        this.logger.log('AcxDashboardBasePage | IsDisplayed | Verifying user is logged in')
        await browser.waitForPageToLoad()
        await this.headerSection.isDisplayed()
        await this.footerSection.isDisplayed()
        this.logger.log(`AcxDashboardBasePage | IsDisplayed | Waiting for path: ${this.pagePath}`)
        await browser.waitUntil(async () => {
            return (await browser.getUrl()).includes(this.pagePath)
        })
    }

    async doLogout(needsInstance = false) {
        return await this.headerSection.doLogout(needsInstance)
    }

    async verifyWelcomeBanner(firstname = undefined) {
        this.logger.log(`verifyWelcomeBanner | Verifying welcome banner for name: ${firstname}`)
        if (firstname === undefined) {
            this.logger.log('verifyWelcomeBanner | Name is not present. Verifying welcome banner for new achieve users')
            await this.welcomeSection.validateNewAchieveUserContent()
        } else {
            await this.welcomeSection.validateAchiveUserContent(firstname)
        }
    }

    async verifyDashboardComponentsAreNotVisible() {
        await this.headerSection.headerNavIsNotDisplayed()
        await this.welcomeSection.isNotDisplayed()
    }

    //DASHBOARD UTILS
    async getPagePropsFromNextJsTag() {
        await this.nextJsData.waitForExist()
        return JSON.parse(await this.nextJsData.getHTML(false))
    }

    async getLoansInformation() {
        const pageProps = (await this.getPagePropsFromNextJsTag()).props.pageProps
        let overviewApi = []
        if (pageProps.products !== undefined) {
            overviewApi = { products: pageProps.products, notification: pageProps.notification }
        } else {
            overviewApi = pageProps.overviewData
        }

        let graphql = pageProps.aplLoans

        this.logger.log({ overviewApi: overviewApi, graphql: graphql })
        return { overviewApi: overviewApi, graphql: graphql }
    }

}

module.exports = AcxDashboardBasePage