/**
 * @author drodriguezFDR
 * @date 12-07-2022
*/
const AboutUsPage = require('../../dotcom/about_us/about_us_page.js')
const ArticlesPage = require('../../dotcom/articles/articles_page.js')
const ContactUsPage = require('../../dotcom/contact_us/contact_us_page.js')
const DebtResolutionPage = require('../../dotcom/products/debt_resolve/debt_resolve_page.js')
const EmployeeStoriesPage = require('../../dotcom/employee_stories/employee_stories_page.js')
const HomeEquityPage = require('../../dotcom/products/home_equity/home_equity_page.js')
const LicensesPage = require('../../dotcom/licenses/licenses_page.js')
const MemberStoriesPage = require('../../dotcom/member_stories/member_stories_page.js')
const PersonalLoansPage = require('../../dotcom/products/personal_loans/personal_loans_page.js')
const PoliciesPage = require('../../dotcom/policies/policies_page.js')
const PressRoomPage = require('../../dotcom/press/press_room/press_room_page.js')
const AchieveBasePage = require('../../achieve_base_page.js')

const policyPage = new PoliciesPage()
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MoloPage = require('../../dotcom/molo/molo_page.js')
const utils = require('../../../utils/utils.js')

class DashFooterSectionPage extends AchieveBasePage {

    constructor(siteInfo) {
        super()
        this.siteInfo = siteInfo
    }

    get footerAchieveLogo() { return $('[data-testid="achieve-logo"]') }
    get footerLeaderText() { return $('[class*=Footer] p[class*=ascendBodySm]') }

    getFooterMenuLocator() { return '[data-testid="footer-menus"]' }
    get footerMenusContent() { return $$(this.getFooterMenuLocator()) }
    getFooterTitleFromColumn(index) { return $(`${this.getFooterMenuLocator()}:nth-of-type(${index}) > *[class*='MuiTypography']`) }
    getFooterLinksFromColumn(index) { return $$(`${this.getFooterMenuLocator()}:nth-of-type(${index}) > ul > li a`) }
    getFooterLinkByHref(index, href) { return $(`${this.getFooterMenuLocator()}:nth-of-type(${index}) > ul > li a[href="${href}"]`) }

    get footerContactCopy() { return $('[class*=Footer_footer-section] > div:nth-child(2) > p') } //Required data-testid
    get footerContactLink() { return $('[class*=Footer_footer-section] > div:nth-child(2) > p > a') } //Required data-testid
    get footerLeader() { return $('[class*=Footer_footer-section] p[class*=Footer_mxp-child],p[class*=ascendBodySm]') }
    get footerCopy() { return $('span[class*=footer-copyright]') }
    get mxpFooterCopy2() { return $('span[class*=footer-copyright] > div') }

    get footerContactCopyText() { return 'For help visit our contact us page' }
    get footerContent() {
        return {
            achieve: {
                mainCopy: 'Achieve is the leader in digital personal finance, built to help everyday people move forward on the path to a better financial future.',
                license: 'NMLS #138464 Equal Housing Lender',
                memberCopyright: `© ${new Date().getFullYear()} Achieve.com, LLC. All rights reserved.`,
                mxpCopyright: `© ${new Date().getFullYear()} Achieve. All rights reserved.`
            },
            fdr: {
                mainCopy: 'Statistics reflect the results of the members we and our affiliates have served since 2002 (as of April 2024)',
                license: null,
                mxpCopyright: `© ${new Date().getFullYear()} Freedom Debt Relief. All rights reserved.`
            }
        }
    }

    get mdFooterLinksContent() {
        return [
            {
                title: 'Manage Debt',
                links: [
                    { text: 'Debt Relief', href: '/debt-relief', page: new DebtResolutionPage() }
                ]
            },
            {
                title: 'Be Savvy',
                links: [
                    { text: 'Articles', href: '/learn', page: new ArticlesPage() },
                    { text: 'Achieve MoLO App', href: '/molo-app', page: new MoloPage() }
                ]
            },
            {
                title: 'Find Loans',
                links: [
                    { text: 'Personal Loans', href: '/personal-loans', page: new PersonalLoansPage() },
                    { text: 'Home Equity Loans', href: '/home-equity-loan', page: new HomeEquityPage() }
                ]
            },
            {
                title: 'Meet Us',
                links: [
                    { text: 'About Achieve', href: '/about', page: new AboutUsPage() },
                    { text: 'Member Stories', href: '/about/member-stories', page: new MemberStoriesPage() },
                    { text: 'Employee Stories', href: '/about/employee-stories', page: new EmployeeStoriesPage() },
                    { text: 'Press Room', href: '/about/press', page: new PressRoomPage() },
                    { text: 'Careers', href: 'https://careers.achieve.com' },
                    { text: 'Contact Us', href: '/about/contact-us', page: new ContactUsPage() },
                ]
            },
            {
                title: 'Important Info',
                links: [
                    { text: 'Policies', href: '/policies', page: policyPage },
                    { text: 'Privacy', href: '/policies#Privacy-Policy', page: policyPage },
                    { text: 'CA Privacy', href: '/policies#CA-Privacy', page: policyPage },
                    { text: 'Licenses', href: '/licenses', page: new LicensesPage() }
                ]
            }
        ]
    }

    async isDisplayed() {
        await this.footerLeaderText.waitForDisplayed()
    }

    async validateMemberDashboardFooter() {
        await this.isDisplayed()
        await browser.addStep(`validateFooter | Verifying if footer columns is equal to ${this.mdFooterLinksContent.length}`, this.mdFooterLinksContent.length == await this.footerMenusContent.length)

        //Verifying links
        await this.verifyFooterLinks()

        //Verifying static content
        await this.footerLeader.validateText(this.footerContent.achieve.mainCopy)
        await this.footerCopy.validateText(this.footerContent.achieve.memberCopyright)

    }

    async validateMXPFooter() {
        await this.isDisplayed()

        //Verifying static content
        await this.footerLeader.validateText(this.footerContent[utils.getBrandConfig()].mainCopy)

        if (utils.isAchieveExecution()) {
            await this.footerCopy.validateText(this.footerContent[utils.getBrandConfig()].license)
            await this.footerCopy.validateText(this.footerContent[utils.getBrandConfig()].mxpCopyright)
        } else {
            await this.footerCopy.validateText(this.footerContent[utils.getBrandConfig()].mxpCopyright)
        }
    }

    async verifyFooterLinks() {
        for (const [index] of (await this.footerMenusContent).entries()) {
            //Verifying title
            logger.log('validateFooter | Verifying footer title')
            await this.getFooterTitleFromColumn(index + 1).validateText(this.mdFooterLinksContent[index].title)

            //Verifying text and link
            for (const [index3, elem3] of (await this.getFooterLinksFromColumn(index + 1)).entries()) {
                logger.log(`validateFooter | Verifying footer link - ${await elem3.getText()}`)
                await elem3.validateText(this.mdFooterLinksContent[index].links[index3].text)
                await elem3.validateHref(this.mdFooterLinksContent[index].links[index3].href)

                //Verifying link
                await this.verifyFooterLink(elem3, this.mdFooterLinksContent[index].links[index3].href, this.mdFooterLinksContent[index].links[index3].page)
            }
        }
    }

    async verifyFooterLink(elem, href, page) {
        logger.log(`verifyFooterLink | Verifying page ${page?.pagePath}. Footer Href: ${href}`)
        const currentUrl = await browser.getUrl() //Will get member dashboard url
        logger.log(href)
        await elem.waitForClickable()
        await elem.click()
        logger.log(`verifyFooterLink | Waiting to currentUrl to include ${href}`)
        await browser.waitUntil(async () => {
            return (await browser.getUrl()).includes(href)
        })
        await browser.waitForPageToLoad()

        if (page !== undefined) {
            logger.log(`verifyFooterLink | Verifying isDisplayed() for ${page.pagePath}`)
            await page.isDisplayed()
        }

        //Going back to Dashboard
        logger.log(`verifyFooterLink | Going back to Member Dashboard ${href}`)
        await browser.url(currentUrl)
        await this.isDisplayed()
    }

    async verifyMXPfooter() {
        await this.isDisplayed()
    }

}

module.exports = DashFooterSectionPage