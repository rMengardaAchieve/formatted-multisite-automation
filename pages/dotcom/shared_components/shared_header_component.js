/**
 * @author drodriguezFDR
 * @date 07-04-2025
*/
const actionsUtils = require('../../../utils/actions_utils.js')
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const launchDarklyUtil = require('../../../utils/launch_darkly.js')
const MpEligibilityPage = require('../../external_sites/growth/mp_eligibility_page.js')
const urlData = require('../../../data/url_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const { THREE_SEC } = require('../../../data/constants/time.js')
const { PUBLIC_UTM_DR_SECTION, PUBLIC_UTM_PL_SECTION, PUBLIC_UTM_HL_SECTION,
    PUBLIC_UTM_WEB_SECTION } = require('../../../data/constants/utms.js')
const ENV = environmentUtil.getEnvironment()
let isDesktop = true

class HeaderNavigationComponent {
    get componentName() { return 'SharedHeaderNavigation' }
    get mobileHeaderBreakpoint() { return 900 }

    //Header locators
    get bodySection() { return $('body') }
    get header() { return $('[data-testid="acx-website-header"]') }
    get logo() {
        return { url: urlData.brand.achieve[environmentUtil.getEnvironment()], selector: $('[data-testid="achieve-header-logo"]') }
    }
    get mobileNavMenuButton() { return $('[data-testid="mobile-nav-open-button"]') }
    get mobileNavCloseButton() { return $('[data-testid="mobile-nav-close-button"]') }

    get headerMainLinks() { return $$('//nav[@data-mobile-nav-open]/ul/li') }
    getHeaderChildLinksByMainIndex(index) { return $$(`//nav[@data-mobile-nav-open]/ul/li[${index}]//ul/li//a`) }

    //Child Header Items
    getHeaderChildItemLinks(parentIndex) { return $$(`//nav[@data-mobile-nav-open]/ul/li[${parentIndex}]//ul/li`) }
    getHeaderChildItemLink(parentIndex, childIndex) {
        return $(`//nav[@data-mobile-nav-open]/ul/li[${parentIndex}]//ul/li[${childIndex}]//a`)
    }
    getHeaderChildItemTitle(parentIndex, childIndex) {
        return $(`//nav[@data-mobile-nav-open]/ul/li[${parentIndex}]//ul/li[${childIndex}]//a//div[1]`)
    }
    getHeaderChildItemText(parentIndex, childIndex) {
        return $(`//nav[@data-mobile-nav-open]/ul/li[${parentIndex}]//ul/li[${childIndex}]//a//div[2]`)
    }
    getHeaderChildLinkByHref(parentIndex, childIndex, href) {
        return $(`//nav[@data-mobile-nav-open]/ul/li[${parentIndex}]//ul/li[${childIndex}]//a[@href="${href}"]`)
    }

    get signInLink() { return $('[data-testid="header-sign-in-link"]') }
    get signInLinkMobileLink() { return $('[data-testid="mobile-nav-sign-in-link"]') }
    get getStartedButton() { return $('[data-testid="header-get-started-button"]') }
    get getStartedButtonFrom2nd() { return $('(//*[@data-testid="header-get-started-button"])[2]') }

    get getStartedMobileButton() { return $('[data-testid="mobile-header-actions-get-started-button"]') }
    getStartedData(section) {
        return {
            linkText: 'Get Started',
            linkUrl: `/get-started?brand=achieve&section=${section}`
        }
    }

    //Texts and Labels
    //Header
    getStartedContent(path) {
        let getStartedContent
        if (
            path == '/' ||
            path.includes('/personal-loans') ||
            path.includes('/about')
        ) {
            getStartedContent = { text: this.getStartedData().linkText, href: this.getStartedData(PUBLIC_UTM_PL_SECTION).linkUrl }
        } else if (path.includes('/resolve-debt')) {
            getStartedContent = { text: this.getStartedData().linkText, href: this.getStartedData(PUBLIC_UTM_DR_SECTION).linkUrl }
        } else if (path.includes('/home-equity-loans')) {
            getStartedContent = { text: this.getStartedData().linkText, href: this.getStartedData(PUBLIC_UTM_HL_SECTION).linkUrl }
        } else {
            getStartedContent = { text: this.getStartedData().linkText, href: this.getStartedData(PUBLIC_UTM_WEB_SECTION).linkUrl }
        }
        return getStartedContent
    }
    get signInLinkContent() { return { text: 'Sign in', href: '/signin' } }

    get headerLinksContent() {
        return [
            {
                title: 'Manage Debt',
                ldFlag: {
                    dev: true,
                    stg: true,
                    prd: true,
                },
                links: [
                    { title: 'Debt Relief', text: 'Reduce debt & stress', href: '/debt-relief', ldFlag: false },
                    {
                        title: 'Debt Consolidation',
                        text: 'Consolidate and reduce debt',
                        href: '/debt-consolidation',
                        ldFlag: true,
                        page: 'debtConsolidation'
                    },
                    { title: 'Achieve GOOD App', text: 'Get out of debt faster', href: '/good-app', ldFlag: true, page: 'good' },
                    {
                        title: 'Debt Payoff Calculator',
                        text: 'Estimate your debt payoff cost',
                        href: '/tools/debt-payoff-calculator',
                        ldFlag: true,
                        page: 'dat'
                    },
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
                    { title: 'Personal Loans', text: 'Personalized lending', href: '/personal-loans', ldFlag: false },
                    { title: 'Home Equity Loans', text: 'Built for homeowners', href: '/home-equity-loan', ldFlag: false },
                    {
                        title: 'Acceleration Loan',
                        text: 'Accelerate your debt relief program',
                        href: '/acceleration-loan',
                        ldFlag: true,
                        page: 'accelerationLoan'
                    },
                    { title: 'HELOC Calculator', text: 'Check your borrowing power', href: '/heloc-payment-calculator', ldFlag: false },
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
                    { title: 'Learn', text: 'Personal finance articles, blogs and videos', href: '/learn', ldFlag: true, page: 'learn' },
                    { title: 'Achieve MoLO App', text: 'Manage your money better', href: '/molo-app', ldFlag: true, page: 'molo' },
                    {
                        title: 'Debt-to-Income Ratio Calculator',
                        text: 'Learn your debt-to-income scenario',
                        href: '/tools/debt-income-ratio-calculator',
                        ldFlag: true,
                        page: 'dti'
                    },
                    {
                        title: 'Debt Fit Quiz',
                        text: 'Get your personal Debt Fit Score',
                        href: '/debt-fit-quiz',
                        ldFlag: false,
                        page: 'debtFitQuiz'
                    },
                    {
                        title: 'Financial Glossary',
                        text: 'Understand common financial terms',
                        href: '/glossary',
                        ldFlag: false,
                        page: 'financialGlossary'
                    },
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
                    { title: 'About Achieve', text: 'Our mission & culture', href: '/about', ldFlag: false },
                    { title: 'Achieve Facts', text: 'By the numbers', href: '/info-facts-about-achieve', ldFlag: false },
                    { title: 'Member Stories', text: 'Meet our members', href: '/about/member-stories', ldFlag: true, page: 'member' },
                    {
                        title: 'Employee Stories',
                        text: 'Meet our passionate team',
                        href: '/about/employee-stories',
                        ldFlag: true,
                        page: 'employee'
                    },
                    { title: 'Press Room', text: 'Achieve in the news', href: '/about/press', ldFlag: true, page: 'press' },
                    { title: 'Partners', text: 'Work with Achieve', href: '/about/partners', ldFlag: true, page: 'partner' },
                    { title: 'Careers', text: 'Join Team Achieve', href: 'https://careers.achieve.com', ldFlag: true, page: 'careers', isExternalSite: true },
                    { title: 'Contact Us', text: 'Let\'s connect', href: '/about/contact-us', ldFlag: true, page: 'contact' },
                ]
            }
        ]
    }

    //Methods
    async isDisplayed() {
        await this.header.waitForExist()
        await this.header.waitForDisplayed()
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
            `validateChildMenuLength | Verifying header submenu length. Should be ${linksCount}`,
            linksCount == await this.getHeaderChildLinksByMainIndex(parentIndex + 1).length
        )
    }

    async isLinkVisible(menuLink) {
        return (!menuLink.ldFlag || (menuLink.ldFlag && launchDarklyUtil.isSectionEnabled(menuLink.page)))
    }

    async verifyHeaderLinks(verifyRoute = true) {
        await this.openHeaderNavIfIsMobile()
        let headerLinksContentLength = 0
        for (const headerLinks of this.headerLinksContent) {
            if (headerLinks.ldFlag[ENV]) {
                headerLinksContentLength++
            }
        }
        await browser.addStep(
            `verifyHeaderLinks | Verifying if header navbar links is equal to ${headerLinksContentLength}`,
            headerLinksContentLength == await this.headerMainLinks.length
        )
        await this.verifyHeaderDropdown(verifyRoute)
        await this.closeHeaderNavIfIsMobile()
    }

    async verifyHeaderDropdown(verifyRoute) {
        isDesktop = ((await browser.getWindowSize()).width > this.mobileHeaderBreakpoint)
        let headerLinksContentIndex = 0

        for (const [index, elem] of (await this.headerMainLinks).entries()) {
            if (!this.headerLinksContent[headerLinksContentIndex].ldFlag[ENV]) {
                headerLinksContentIndex++
            }
            if (this.headerLinksContent[headerLinksContentIndex].links !== undefined && this.headerLinksContent[headerLinksContentIndex].ldFlag[ENV]) {
                await this.validateChildMenuLength(index, this.headerLinksContent[headerLinksContentIndex].links)
                await this.validateChildMenu(elem, index, verifyRoute, headerLinksContentIndex)
                headerLinksContentIndex++
            }
        }
    }

    async validateChildMenu(parentElement, parentIndex, verifyRoute, headerLinksContentIndex) {
        for (const [menuIndex] of await (this.getHeaderChildItemLinks(parentIndex + 1)).entries()) {
            // Verifying header link content
            const menuData = await this.verifyChildLinkContent(parentElement, parentIndex, menuIndex, headerLinksContentIndex)

            if (verifyRoute) {
                let currentUrl
                if (menuData?.isExternalSite) { currentUrl = await browser.getUrl() }
                //Verifying link route navigation
                const menuItemElement = await this.getHeaderChildItemLink(parentIndex + 1, menuIndex + 1)
                //await this.verifyHeaderLink(parentElement, menuItemElement, menuData.href)
                await actionsUtils.tryToClickOrRefreshBeforeNewAttempt(
                    menuItemElement,
                    menuData.href,
                    { scrollY: 0, elementToHoverBeforeClick: parentElement, attempts: 3 }
                )

                // Going back to WWW site
                if (menuData?.isExternalSite) await browser.url(currentUrl)
            }
        }
    }

    async verifyChildLinkContent(parentElement, parentIndex, menuIndex, headerLinksContentIndex, verifyRoute) {
        await this.openHeaderTab(parentElement, menuIndex, verifyRoute, 3)
        await browser.waitUntil(async () => {
            return await (await this.getHeaderChildItemLink(parentIndex + 1, menuIndex + 1)).getText() !== ''
        })

        let menuItemElement = await this.getHeaderChildItemLink(parentIndex + 1, menuIndex + 1)
        let menuTitleElement = await this.getHeaderChildItemTitle(parentIndex + 1, menuIndex + 1)
        let menuTextElement = await this.getHeaderChildItemText(parentIndex + 1, menuIndex + 1)

        let menuData = this.getMenuDataFromObj(
            this.headerLinksContent[headerLinksContentIndex].links,
            'title',
            await (await menuTitleElement).getText()
        )

        //Verifying if LD Flag is enabled
        await menuTitleElement.validateText(menuData.title)
        if (isDesktop) await menuTextElement.validateText(menuData.text)
        await menuItemElement.validateHref(menuData.href)

        return menuData
    }

    async validateSingleMenu(element, index, verifyRoute) {
        await element.waitForClickable()
        await element.validateText(this.headerLinksContent[index].title)
        await element.validateHref(this.headerLinksContent[index].link)
        if (verifyRoute) {
            await element.click()
            await browser.waitForUrl(this.headerLinksContent[index].link)
            await browser.waitForPageToLoad()
        }
    }

    async openHeaderTab(parentElement, menuIndex, verifyRoute, attemps, currentAttempt) {
        if (!currentAttempt) currentAttempt = 1
        if (currentAttempt <= attemps) {
            try {
                //Opening dropdown
                if (isDesktop) {
                    logger.log('openHeaderTab | Desktop | Opening header tab')
                    await parentElement.moveTo()
                    await browser.waitUntil(async () => {
                        return await parentElement.getAttribute('data-active') == 'true'
                    }, { timeout: THREE_SEC })
                }

                //Opening parent menu on mobile
                if (!isDesktop && (menuIndex < 1 || verifyRoute)) {
                    await parentElement.waitForClickable(); await parentElement.click()
                }
            } catch (e) {
                logger.log(`openHeaderTab | Catch block | Failed doing hover. Retrying. Current page: ${await browser.getUrl()}`)
                await browser.refresh()
                await browser.waitForPageToBeLoaded()
                await this.openHeaderTab(parentElement, menuIndex, attemps, currentAttempt + 1)
            }
        } else {
            throw new Error('openHeaderTab | We couldn\'t open header tab')
        }

    }

    async openHeaderNavIfIsMobile() {
        if ((await browser.getWindowSize()).width < this.mobileHeaderBreakpoint) {
            await this.mobileNavMenuButton.waitForDisplayed()
            await this.mobileNavMenuButton.waitForClickable()
            await this.mobileNavMenuButton.click()
        }
    }

    async closeHeaderNavIfIsMobile() {
        if ((await browser.getWindowSize()).width < this.mobileHeaderBreakpoint) {
            await this.mobileNavCloseButton.waitForDisplayed()
            await this.mobileNavCloseButton.waitForClickable()
            await this.mobileNavCloseButton.click()
        }
    }

    async validateHeaderLogo() {
        await this.logo.selector.waitForDisplayed()
        await this.logo.selector.click()
        await browser.waitUntil(async () => {
            return (await browser.getUrl()).includes(this.logo.url)
        })
    }

    async validateHeader() {
        await this.validateHeaderLogo()
        await this.verifyHeaderLinks()
    }

    async validateMobileHeader() {
        await this.validateHeaderLogo()
        await this.verifyHeaderLinks()
        await this.validateCTA()
    }

    async validateCTA() {
        const currentUrl = await browser.getUrl()
        const url = new URL(currentUrl)
        const path = url.pathname
        let getStartedBtn = await this.getStartedButton
        let signInLink = await this.signInLink

        if ((await browser.getWindowSize()).width < this.mobileHeaderBreakpoint) {
            await this.openHeaderNavIfIsMobile()
            getStartedBtn = await this.getStartedMobileButton
            signInLink = await this.signInLinkMobileLink
        }

        await this.isDisplayed()
        // Verifying if we are not getting get started conflict
        if (!await getStartedBtn.isDisplayed()) {
            getStartedBtn = await this.getStartedButtonFrom2nd
        }

        // Get started CTA Validation
        await getStartedBtn.waitForDisplayed()
        await getStartedBtn.validateText(this.getStartedContent(path).text)
        await getStartedBtn.validateHref(this.getStartedContent(path).href)
        await getStartedBtn.click()

        await browser.waitUntil(async () => {
            return await browser.getUrl() !== currentUrl.includes(this.getStartedContent(path).href.split('?')[1])
        })
        await browser.url(currentUrl)

        if ((await browser.getWindowSize()).width < this.mobileHeaderBreakpoint) await this.openHeaderNavIfIsMobile()

        await signInLink.waitForDisplayed()
        await signInLink.validateText(this.signInLinkContent.text)
        await signInLink.validateHref(this.signInLinkContent.href)
        await signInLink.click()

        await browser.waitUntil(async () => {
            return await browser.getUrl() !== currentUrl.includes(this.signInLinkContent.href.split('?')[1])
        })
        await browser.url(currentUrl)
    }

    //Validations
    getMenuDataFromObj(data, keyToSearch, searchValue) {
        return data.filter(
            function (data) { return data[keyToSearch] == searchValue }
        )[0]
    }

    async scrollToHeader() {
        await (await this.bodySection).scrollIntoView({ behavior: 'smooth' })
        await browser.pause(2000)
    }

    /**
     * Will verify navigation header was loaded as expected and click on Get started buttton
     * @returns PXP Product picker instance
     */
    async goToGetStarted() {
        try {
            await this.getStartedButton.waitForDisplayed()
            await this.getStartedButton.click()
        } catch (e) {
            logger.log(`goToGetStarted | Error while validating header: ${e.message}`)
            await this.getStartedButtonFrom2nd.waitForDisplayed()
            await this.getStartedButtonFrom2nd.click()
        }
        return new MpEligibilityPage()
    }
}

module.exports = HeaderNavigationComponent