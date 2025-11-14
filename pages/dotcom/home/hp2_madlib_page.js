/**
* @author drodriguezFDR
* @date 08-23-2022
*/

const BasePage = require('../dotcom_base_page.js')

class HPMadLib extends BasePage {

    //Step 1
    get madLibFirstTitle() { return $('[data-testid="mad-lib-container"] p') }
    get madLibTitleOne() { return $('[data-testid="mad-lib-title-one"]') }
    get madLibTitleTwo() { return $('[data-testid="mad-lib-title-two"]') }
    get wantToSelect() { return $('[data-testid="mad-lib-container"] div[data-testid="mad-lib-select-one"]') }
    get iAmSelect() { return $('[data-testid="mad-lib-container"] div[data-testid="mad-lib-select-two"]') }
    get dropdownListContainer() { return $('ul[role="listbox"]') }
    selectDropdownItemByIndex(index) { return $(`ul[role="listbox"] > li:nth-child(${index})`) }
    get seeMyRecommendationsBtn() { return $('[data-testid="mad-lib-container"] button') }

    //Step 2
    get resultsTitle() { return $('[data-testid="mad-lib-results-title"]') }
    get resultsReset() { return $('[data-testid="mad-lib-results-reset"]') }
    get mobileExpandBtn() { return $('a.MadLib_mobile-expand-link__qllSp') }

    //Results
    getCardTitleByIndex(index) { return $(`//div[@data-testid="mad-lib-results-card-item-${index}"]//*[contains(@data-testid,'card-recommended-title')]`) }
    get recommendedItems() { return $$('//div[@data-testid="mad-lib-results-card-item-0"]//div[contains(@class,"CardRecommended_card-recommended-items")]/div') }
    getCardTextByIndex(index) { return $(`//div[@data-testid="mad-lib-results-card-item-${index}"]//p[contains(@data-testid, "card-recommended-text-")]`) }
    getCardButtonByIndex(index) { return $(`div[data-testid="mad-lib-results-card-item-${index}"] a`) }

    get moreInfoText() { return 'Learn More' }
    get selectProductText() { return 'Find your solution' }
    get madLibContent() {
        return {
            step1: {
                title: 'What are your money goals?',
                titleOne: 'I want to',
                titleTwo: 'I am',
            },
            step2: {
                subtitle: 'We’ll find a solution that’s right for you.',
                resetText: 'Start over'
            }
        }
    }

    get debtResolveCard() {
        return {
            title: 'Resolution',
            text: 'Our team works with your creditors to get rid of your debt and free up your cash flow — without needing a loan or great credit.',
            items: ['850K+ members helped', 'Average program time is 24-48 months'],
            selectOfferHref: '/get-started?brand=achieve&section=achieve_dr',
            moreInfoHref: '/resolve-debt'
        }
    }

    get homeEquityCard() {
        return {
            title: 'A home equity loan',
            text: 'A smart way to access the equity in your home is with a home equity loan with a fixed rate. No refinance required.',
            items: ['2 minutes to see if you qualify', '$10,000 average saved/year'],
            selectOfferHref: '/get-started?brand=achieve&section=achieve_hl',
            moreInfoHref: '/home-equity-loan'
        }
    }

    get personalLoanCard() {
        return {
            title: 'Personal loans',
            text: 'Looking for options? A customized personal loan is a great way to get a term and rate built around your needs.',
            items: ['$7.5 billion+ loans to members', 'Funding turnaround in 24-72 hours'],
            selectOfferHref: '/get-started?brand=achieve&section=achieve_pl',
            moreInfoHref: '/personal-loans'
        }
    }

    get defaultCard() {
        return {
            title: 'If you’re not sure what to do, we can help',
            text: 'Get a detailed and personalized explanation of all your options.',
            selectOfferHref: '/get-started?brand=achieve&section=achieve_web'
        }
    }

    //Order must be the same than data-testid. [Recommended, LeftCard, RightCard]
    get recommendationResults() {
        return [
            [this.personalLoanCard, this.homeEquityCard, this.debtResolveCard],
            [this.homeEquityCard, this.debtResolveCard, this.personalLoanCard],
            [this.debtResolveCard, this.homeEquityCard, this.personalLoanCard],
            [this.defaultCard],
        ]
    }

    //Methods
    async selectReasonOne(index) {
        await this.wantToSelect.waitForExist()
        await this.wantToSelect.click()
        await (await this.selectDropdownItemByIndex(index)).waitForDisplayed()
        await (await this.selectDropdownItemByIndex(index)).click()
    }

    async selectReasonTwo(index) {
        await this.iAmSelect.waitForDisplayed()
        await this.iAmSelect.click()
        await (await this.selectDropdownItemByIndex(index)).waitForDisplayed()
        await (await this.selectDropdownItemByIndex(index)).click()
    }

    async fillRecommendationForm(firstIndex = 1, secondIndex = 1) {
        await this.selectReasonOne(firstIndex)
        await this.selectReasonTwo(secondIndex)
        await this.seeMyRecommendationsBtn.waitForClickable()
        await this.seeMyRecommendationsBtn.click()
        await this.resultsReset.waitForExist()
        await this.resultsReset.waitForDisplayed()
    }

    async doResetRecommendations() {
        await this.resultsTitle.scrollIntoView()
        await this.resultsReset.waitForClickable()
        await this.resultsReset.click()
        await this.wantToSelect.waitForExist()
        await this.wantToSelect.waitForClickable()
        await this.wantToSelect.waitForDisplayed()
        await this.seeMyRecommendationsBtn.waitForDisplayed()
    }

    async verifyResetForm() {
        await this.fillRecommendationForm()
        await this.doResetRecommendations()
    }

    async selectCardByIndex(index) {
        //Verifying isMobile?
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            await this.getCardButtonByIndex(index).waitForClickable()
            await (await this.getCardButtonByIndex(index)).click()
        } else {
            await this.mobileExpandBtn.waitForClickable()
            await this.mobileExpandBtn.click()
            await this.getCardButtonByIndex(index).waitForClickable()
            await (await this.getCardButtonByIndex(index)).click()
        }
    }

    async validateRecommendedCard(index, productData) {
        await (await this.getCardTitleByIndex(index)).waitForExist()
        await (await this.getCardTitleByIndex(index)).waitForDisplayed()
        await (await this.getCardTitleByIndex(index)).validateText(productData.title)
        await (await this.getCardTextByIndex(index)).validateText(productData.text)
        //Items
        for (const [index, elem] of (await this.recommendedItems).entries()) {
            await elem.validateText(productData.items[index])
        }
        await (await this.getCardButtonByIndex(index)).waitForExist()
        await (await this.getCardButtonByIndex(index)).validateHref(productData.selectOfferHref)
    }

    async validateAlternativeCard(index, productData) {
        if (((await browser.getWindowSize()).width < this.cssBreakpoints.width1024) && index < 2) {
            await this.mobileExpandBtn.waitForExist()
            await this.mobileExpandBtn.waitForClickable()
            await this.mobileExpandBtn.click()
        }

        await (await this.getCardTitleByIndex(index)).validateText(productData.title)
        await (await this.getCardTextByIndex(index)).validateText(productData.text)
        await (await this.getCardButtonByIndex(index)).validateHref(productData.moreInfoHref)
    }

    async verifyRecommendations() {
        for (const [index, elem] of this.recommendationResults.entries()) {
            await this.fillRecommendationForm(1, index + 1)
            for (const [index2, elem2] of elem.entries()) {
                if (index2 === 0) {
                    await this.validateRecommendedCard(index2, elem2)
                } else {
                    await this.validateAlternativeCard(index2, elem2)
                }

            }

            //Reset recommendation to run a new search
            await this.doResetRecommendations()
        }
    }

    async verifyRedirections() {
        const currentUrl = await browser.getUrl()
        for (const [index, elem] of this.recommendationResults[0].entries()) {
            await this.fillRecommendationForm()
            await this.selectCardByIndex(index)

            if (index == 0) {
                await browser.waitUntil(async () => { return (await browser.getUrl()).includes(elem.selectOfferHref) })
            } else {
                await browser.waitUntil(async () => { return (await browser.getUrl()).includes(elem.moreInfoHref) })
            }

            await browser.url(currentUrl)
        }
    }

    async verifyStep1Content() {
        await this.madLibTitleOne.waitForDisplayed()
        await (await this.madLibFirstTitle).validateText(this.madLibContent.step1.title)
        await (await this.madLibTitleOne).validateText(this.madLibContent.step1.titleOne)
        await (await this.madLibTitleTwo).validateText(this.madLibContent.step1.titleTwo)
    }

    async verifyStep2Content() {
        await this.resultsTitle.waitForDisplayed()
        await (await this.resultsReset).validateText(this.madLibContent.step2.resetText)
    }

    async verifyMadlibContent() {
        await this.verifyStep1Content()
        await this.fillRecommendationForm()
        await this.verifyStep2Content()
        await this.doResetRecommendations()
    }

    async isDisplayed() {
        await this.madLibFirstTitle.waitForExist()
        await this.madLibFirstTitle.waitForDisplayed()
    }
}

module.exports = HPMadLib
