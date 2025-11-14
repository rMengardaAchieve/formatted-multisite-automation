/**
 * @author drodriguezFDR
 * @date 08-23-2023
*/
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const BasePage = require('@ffn/automation-core/pages/base_page.js')
const utils = require('../../../../utils/utils.js')
const AchieveLoansNav = require('./sections/header_navigation.js')

class AchievePortalBasePage extends BasePage {

    //Created a ticket to automate their API
    get stgRegistrationLink() { return 'engagement/registration/efs/v2/leads/registration?token=eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJMRU5EQUdFIiwiYXVkIjoiaHR0cDovL2xlbmRhZ2UuY29tIiwibG9hbl9zb3VyY2UiOiJsZW5kaW5ndHJlZSIsImxvYW5faWQiOiJjNGE4ZTUyMi1kY2ZlLTQ2YWEtYWE3OS1iYmYxYWM3ZjA2MGQifQ.1fGA7cVFAVZCfJruqqwYWJbvkn2O6McFZ7ku2zt1mO8&utm_objective=offers_click&utm_term=a9acaeb8-250a-4c7e-9645-ed9f41c38c75&utm_campaign=Lendage%20Filter&utm_medium=partner&utm_source=lendingtree&utm_content=marketplace&offerId=8fc57e3f-04ef-4397-bd7a-e0582f9fc414&utm_creative=8fc57e3f-04ef-4397-bd7a-e0582f9fc414' }
    get stgRegistrationEmail() { return 'testlendageteamstg+ktezqanb4ayfitqmja8py7fz@k8j52d6p.mailosaur.net' }

    constructor() {
        super()
        this.ahlNavigation = new AchieveLoansNav()
    }

    async navigate() {
        await utils.maximizeIfBrowserEdgeBS() //Edge browser is not getting a desktop resolution on Browserstack
        this.logger.log('Navigating to ' + this.pagePath)
        this.logger.log(this.basePortalUrl)
        await browser.url(this.basePortalUrl + this.pagePath)
        await browser.waitForPageToLoad()
    }

    async navigatetoRegistrationLinkSTG() {
        this.logger.log('Navigating to a Registration AHL link' + this.stgRegistrationLink)
        await browser.url(this.basePortalUrl + this.stgRegistrationLink)
        await browser.waitForPageToLoad()

        const PasswordlessPage = require('../../../acx_auth/main/verify/passwordless_step_page.js')
        return new PasswordlessPage(this.stgRegistrationEmail)
    }

    async doLogout() {
        this.logger.log('AHL Portal | doLogout | Doing Signout')
        return this.ahlNavigation.doSignout()
    }

    getPortalUrl() {
        return {
            dev: 'https://achieveloans.dev.lndgcp.com/',
            stg: 'https://achieveloans.stg.lndgcp.com/',
            prd: 'https://achieveloans.com/'
        }
    }

    get basePortalUrl() { return (this.getPortalUrl()[environmentUtil.getEnvironment()]) }
    get basePortalUrlWithoutSlash() { return (this.getPortalUrl()[environmentUtil.getEnvironment()]).slice(0, -1) }

}
module.exports = AchievePortalBasePage
