/**
 * @author drodriguezFDR
 * @date 07-04-2025
*/
const actionsUtils = require('../../../utils/actions_utils.js')
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const launchDarklyUtil = require('../../../utils/launch_darkly.js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const ENV = environmentUtil.getEnvironment()

class FooterNavigationComponent {
    get componentName() { return 'SharedFooterNavigation' }
    get mobileFooterBreakpoint() { return 1024 }

    //Header locators
    get bodySection() { return $('body') }
    get mobileNavMenuButton() { return $('[data-testid="mobile-nav-open-button"]') }
    get mobileNavCloseButton() { return $('[data-testid="mobile-nav-close-button"]') }

    //Footer locators
    get footerLogoLink() { return $('footer a[data-testid="achieve-logo"]') }
    get footerLogoImg() { return $('footer a[data-testid="achieve-logo"] img') }
    get footerTextContent() { return $$('footer p') }
    getFooterRow(index) { return `//div[contains(@data-testid,"footer-menus")]/div[1]/p[${index}]` }
    get footerText() { return $('//div[contains(@data-testid,"footer-menus")]/p') }

    get footerDisclaimer() { return $('div[data-testid="footer-page-disclosure"] > p') }
    get footerCopyright() { return $('[data-testid="footer-copyright"]') }

    //Footer Links Locators
    getFooterMenuLocator() { return '(//nav[@data-testid="footer-menus"])' }
    get footerMenusContent() { return $$(this.getFooterMenuLocator()) }
    getFooterTitleFromColumn(index) { return $(`${this.getFooterMenuLocator()}[${index}]/*[@data-testid="footer-menu-title"]`) }
    getFooterLinksFromColumn(index) { return $$(`${this.getFooterMenuLocator()}[${index}]/ul/li//a`) }

    //Texts and Labels
    //Footer
    get achieveFooterLogo() { return { href: '/' } }
    get achieveFooterText() { return 'Achieve is the leader in digital personal finance, built to help everyday people move forward on the path to a better financial future.' }
    get achieveDataText() { return { address: '2114 E Freedom Way', zipCity: 'Tempe AZ 85281', phone: '888-888-8888' } }
    get achieveDislaimerText() {
        return (
            'Our goal is to help you improve your finances, make informed financial decisions and be confident in the decisions you ' +
            'make. However, neither Achieve, LLC, nor any of its affiliates or subsidiaries are financial advisors, tax consultants, ' +
            'credit counselors or attorneys and nothing published on our websites should be construed as financial or legal advice. ' +
            'We recommend you consult with the appropriate professional before making any serious financial decisions. If we refer ' +
            'you to a partner who operates in one or more of these areas, we may be compensated by that partner but it will be them, ' +
            'and not us, who provides these services.'
        )
    }
    get achieveCopy() { return 'Achieve. All rights reserved.' }
    get skipFooterColumn() { return 'Important Info' }
    get footerLinksContent() {
        return [
            {
                title: 'Manage Debt',
                ldFlag: {
                    dev: true,
                    stg: true,
                    prd: true,
                },
                links: [
                    { text: 'Debt Relief', href: '/debt-relief', ldFlag: false },
                    { text: 'Debt Consolidation', href: '/debt-consolidation', ldFlag: true, page: 'debtConsolidation' },
                    { text: 'Achieve GOOD App', href: '/good-app', ldFlag: true, page: 'good' },
                    { text: 'Debt Payoff Calculator', href: '/tools/debt-payoff-calculator', ldFlag: true, page: 'dat' },
                ]
            },
            {
                title: 'Find Loans',
                ldFlag: {
                    dev: true,
                    stg: true,
                    prd: true,
                },
                links: [
                    { text: 'Personal Loans', href: '/personal-loans', ldFlag: false },
                    { text: 'Home Equity Loans', href: '/home-equity-loan', ldFlag: false },
                    { text: 'Acceleration Loan', href: '/acceleration-loan', ldFlag: true, page: 'accelerationLoan' },
                    { text: 'HELOC Calculator', href: '/tools/heloc-payment-calculator', ldFlag: true, page: 'helocCalculator' }
                ]
            },
            {
                title: 'Be Savvy',
                ldFlag: {
                    dev: true,
                    stg: true,
                    prd: true,
                },
                links: [
                    { text: 'Dollars & Sense', href: '/learn', ldFlag: true, page: 'learn', hrefRedirect: '/learn' },
                    { text: 'Articles', href: '/learn', ldFlag: true, page: 'learn' },
                    { text: 'Achieve MoLO App', href: '/molo-app', ldFlag: true, page: 'molo' },
                    { text: 'DTI Ratio Calculator', href: '/tools/debt-income-ratio-calculator', ldFlag: true, page: 'dti' },
                    { text: 'Financial Glossary', href: '/glossary', ldFlag: true, page: 'financialGlossary' }
                ]
            },
            {
                title: 'Meet Us',
                ldFlag: {
                    dev: true,
                    stg: true,
                    prd: true,
                },
                links: [
                    { text: 'About Achieve', href: '/about', ldFlag: false },
                    { text: 'Achieve Facts', href: '/info-facts-about-achieve', ldFlag: false },
                    { text: 'Member Stories', href: '/about/member-stories', ldFlag: true, page: 'member' },
                    { text: 'Employee Stories', href: '/about/employee-stories', ldFlag: true, page: 'employee' },
                    { text: 'Press Room', href: '/about/press', ldFlag: true, page: 'press' },
                    { text: 'Blog', href: '/about/blog', ldFlag: true, page: 'learn', hrefRedirect: '/learn' },
                    { text: 'Partners', href: '/about/partners', ldFlag: true, page: 'partner' },
                    { text: 'Careers', href: 'https://careers.achieve.com', ldFlag: true, page: 'careers' },
                    { text: 'Contact Us', href: '/about/contact-us', ldFlag: true, page: 'contact' },
                ]
            },
            {
                title: 'Important Info',
                ldFlag: {
                    dev: true,
                    stg: true,
                    prd: true,
                },
                links: [
                    { text: 'Policies', href: '/policies', ldFlag: false },
                    { text: 'Privacy', href: '/policies#Privacy-Policy', ldFlag: false },
                    { text: 'CA Privacy', href: '/policies#CA-Privacy', ldFlag: false },
                    { text: 'Licenses', href: '/licenses', ldFlag: true, page: 'licenses' },
                ]
            }
        ]
    }

    //Methods
    async isDisplayed() {
        await this.footerLogoLink.waitForExist()
        await this.footerLogoLink.waitForDisplayed()
    }

    //Header Methods section
    async validateChildMenuLength(parentIndex, links) {
        let linksCount = 0
        for (const link of links) {
            if (link.ldFlag) {
                if (await this.isLinkVisible(link)) linksCount++
            } else {
                linksCount++
            }
        }

        await browser.addStep(
            `Verifying header submenu length. Should be ${linksCount}`,
            linksCount == await this.getHeaderChildLinksByMainIndex(parentIndex + 1).length
        )
    }

    async isLinkVisible(menuLink) {
        return (!menuLink.ldFlag || (menuLink.ldFlag && launchDarklyUtil.isSectionEnabled(menuLink.page)))
    }

    //Footer Methods section
    async verifyFooterAchieveInfo() {
        await this.footerLogoLink.validateHref(this.achieveFooterLogo.href)
        await this.footerText.validateText(this.achieveFooterText)
    }

    async verifyFooterLinks() {
        // Step 1: Count enabled footer columns for the current environment
        let footerLinksContentLength = 0
        for (const footerLinks of this.footerLinksContent) {
            if (footerLinks.ldFlag[ENV]) {
                footerLinksContentLength++
            }
        }

        // Step 2: Validate the number of visible footer columns
        await browser.addStep(
            `Verifying if footer columns is equal to ${footerLinksContentLength}`,
            footerLinksContentLength == await this.footerMenusContent.length
        )

        footerLinksContentLength = 0
        // Step 3: Iterate through each visible footer column
        let footerLinksContentIndex = 0
        for (const [columnIndex] of (await this.footerMenusContent).entries()) {
            const footerTitleElement = await this.getFooterTitleFromColumn(columnIndex + 1)
            await footerTitleElement.validateText(this.footerLinksContent[footerLinksContentIndex].title)

            logger.log(`Validating Footer Column: ${this.footerLinksContent[footerLinksContentIndex].title}`)

            if (!(this.footerLinksContent[footerLinksContentIndex].title === this.skipFooterColumn)) {
                // Step 3a: Validate links by column
                await this.validateFooterLinksByColumn(footerLinksContentIndex, columnIndex)
            }
            footerLinksContentIndex++
        }
    }

    async validateFooterLinksByColumn(footerLinksContentIndex, columnIndex) {
        // Step 3a: Validate each link in the column
        for (const [linkIndex] of await (this.footerLinksContent[footerLinksContentIndex].links).entries()) {
            const footerLinkData = this.footerLinksContent[footerLinksContentIndex].links[linkIndex]
            const expectedHref = footerLinkData.href
            let elements = await this.getFooterLinksFromColumn(columnIndex + 1)
            let elem = null

            // Iterate over all elements matching the expected href to find the exact one
            // The loop checks each element's 'href' attribute by cleaning its query parameters and retaining any hash fragment.
            // This is to disambiguate between elements with href like '/policies' and '/policies#Privacy-Policy', for example
            for (const el of elements) {
                const actualHref = await el.getAttribute('href')
                const path = actualHref.split('?')[0]
                const hash = actualHref.includes('#') ? '#' + actualHref.split('#')[1] : ''
                const cleanHref = path + hash

                if (cleanHref === expectedHref && await el.getText() == footerLinkData.text) {
                    logger.log(`Found matching link: ${footerLinkData.text} with href: ${cleanHref}`)
                    elem = el
                    break
                }
            }

            if (await this.isLinkVisible(footerLinkData)) {
                logger.log(`Validating visible link: ${footerLinkData.text}`)
                await elem.validateText(footerLinkData.text)
                for (const part of expectedHref.split('#')) {
                    await elem.validateHref(part)
                }
            } else {
                await browser.addStep(
                    `Verifying ${footerLinkData.text} is not visible on footer`,
                    await elem.isDisplayed() == false
                )
            }
        }
    }

    async verifyFooterDisclosure() {
        //TBD
        //await expect(await this.footerDisclaimer).toHaveText(this.achieveDislaimerText)
    }

    async verifyFooterCopyrightAndSocial() {
        await expect(await this.footerCopyright).toHaveTextContaining(['©', (new Date()).getFullYear(), this.achieveCopy])
    }

    //Validations
    async validateFooterContent() {
        await this.verifyFooterAchieveInfo()
        await this.verifyFooterCopyrightAndSocial()
        await this.verifyFooterLinks()
    }

    async validateFooterRoutes() {
        let footerLinksContentIndex = 0
        for (const [index] of (await this.footerMenusContent).entries()) {
            if (!this.footerLinksContent[footerLinksContentIndex].ldFlag[ENV]) {
                footerLinksContentIndex++
            }
            const baseUrl = await browser.getUrl()
            for (const elem of (await this.getFooterLinksFromColumn(index + 1)).values()) {
                const dataToValidate = this.getMenuDataFromObj(
                    this.footerLinksContent[footerLinksContentIndex].links, 'text', await elem.getText()
                )
                logger.log(`validateFooterRoutes | Validating ${dataToValidate?.text} link. Href: ${dataToValidate.href}. hrefRedirect: ${dataToValidate?.hrefRedirect} `)

                // Setting urlParams and expectedUrl by server redirect
                let urlParams, expectedUrl
                if (dataToValidate?.hrefRedirect !== undefined) {
                    urlParams = dataToValidate.hrefRedirect.split('#')
                    expectedUrl = dataToValidate.hrefRedirect
                } else {
                    urlParams = dataToValidate.href.split('#')
                    expectedUrl = dataToValidate.href
                }

                // Clicking on footer link
                await elem.waitForExist()
                await actionsUtils.tryToClickOrRefreshBeforeNewAttempt(elem, expectedUrl, 2)

                // Verifying we are keeping url parameters
                await this.verifyUrlParameters(urlParams)

                await browser.url(baseUrl)
                await browser.waitForUrl(baseUrl)
                await browser.waitForPageToLoad()
            }

            footerLinksContentIndex++
        }
    }

    getMenuDataFromObj(data, keyToSearch, searchValue) {
        return data.filter(
            function (data) { return data[keyToSearch] == searchValue }
        )[0]
    }

    async scrollToFooter() {
        await (await this.footerCopyright).scrollIntoView({ behavior: 'smooth' })
        await browser.pause(2000)
    }

    async verifyUrlParameters(urlParams) {
        for (const param of urlParams) {
            await browser.addStep(`Validating url includes ${param}`, (await browser.getUrl()).includes(param))
        }
    }

}

module.exports = FooterNavigationComponent