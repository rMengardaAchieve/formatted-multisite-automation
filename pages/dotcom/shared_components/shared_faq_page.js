/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')
const cssData = require('../../../data/dotcom/css_data.js')
class SharedFaq extends BasePage {
    get componentName() { return 'SharedFaq' }

    get mobileCssBreakpoint() { return 1024 }
    get title() { return $('#faq-section [data-testid="title-divider-title"]') }
    async getFaqTitleContent() { return await contentful.getEntryText('1RjNXKm3tm6kKpC2jqRZci') }
    get faqAccordionItems() { return $$('[data-testid="faqs-grid-item-accordion"] > div[data-testid="faqs-accordion"]') }
    get faqQuestions() { return $$('[data-testid="faqs-question"]') }
    getCardByIndex(index) { return `[data-testid='faqs-grid-item-accordion'] > div[data-testid="faqs-accordion"]:nth-of-type(${index})` }
    async getQuestionByCardIndex(index) { return $(`${this.getCardByIndex(index)} [data-testid="faqs-question"] [data-testid="accordion-summary-text"]`) }
    async getAnswerByCardIndex(index) { return $(`${this.getCardByIndex(index)} [data-testid="faqs-answer"] p`) }
    get getStartedBtn() { return $('a:has([data-testid="faqs-button"])') }
    get getStartedBtnTextContent() { return 'Get Started' }
    get getStartedBtnHrefContent() { return '/get-started?brand=achieve&section=achieve_web' }

    get showMoreButton() { return $('[data-testid="faqs-grid-item-button"] > div > button') }

    // CSS
    get questionDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.mediumMd) }
    get answerDesktopCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    get questionMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.heading.smallMd) }
    get answerMobileCss() { return Object.assign({ color: cssData.colors.black }, cssData.globalTypo.body.smallRg) }

    //Method
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    async validateTitle() {
        await this.isDisplayed()
        await this.title.validateText(await this.getFaqTitleContent())
    }

    async validateCards() {
        await this.title.waitForDisplayed()
        const faqContent = await this.getfaqContent()
        if (await this.showMoreButton.isExisting()) {
            const button = await this.showMoreButton
            const buttonLocation = await button.getLocation('y')

            // scroll into view is not working here. there is a z-indexed iframe blocking the button
            await browser.execute((yPosition) => {
                // eslint-disable-next-line no-undef
                window.scrollTo(0, yPosition - 100)
            }, buttonLocation)
            await button.click()
        }
        await browser.addStep(`Validating faq length is equal to ${Object.keys(faqContent).length}`, (Object.keys(faqContent).length === await (await this.faqAccordionItems).length))
        await (await this.title).scrollIntoView()

        // Checks if the first faq question is already opened by default. If it is opened, reset it by closing it before running test
        if (await this.faqQuestions[0].getAttribute('aria-expanded') === 'true') {
            await this.faqQuestions[0].click()
            await browser.waitUntil(async () => {
                return await this.faqQuestions[0].getAttribute('aria-expanded') === 'false'
            })
            await browser.pause(500) // Slight pause to delay in consideration of animation
        }

        for (const [index, elem] of (await this.faqAccordionItems).entries()) {
            //Opening only for more FAQ items
            await (await this.title).scrollIntoView({ block: 'center', inline: 'center' })
            await elem.waitForClickable()
            await elem.click()

            // Slight pause to delay in consideration of animation of the FAQ opening the answer box
            await browser.pause(500)

            let questionText = (await (await this.getQuestionByCardIndex([index + 1])).getText()).normalize().trim()
            this.logger.log('Validating question ' + index + ' contains text: ' + faqContent[index].question)
            await expect(questionText).toContain(faqContent[index].question.normalize().trim())

            //Wait to see the Answer text visible
            await (await this.getAnswerByCardIndex([index + 1])).waitForDisplayed()

            let answerText = (await (await this.getAnswerByCardIndex([index + 1])).getText()).normalize().trim()

            //some items on the FAQ have only <ul> or <ol> list as answer,
            //which does not return any text from contentful,
            //so we should skip validation in those cases
            if (faqContent[index].answer && faqContent[index].answer.trim() !== '') {
                this.logger.log('Validating answer ' + index + ' contains text: ' + faqContent[index].answer)
                await expect(answerText).toContain((faqContent[index].answer.normalize().trim()).substring(0, 200))
            } else {
                this.logger.log('Skipping validation for answer ' + index + ' (no comparable content)')
            }
        }
    }

    async validateContent() {
        await this.title.waitForDisplayed()
        await this.validateTitle()
        await this.validateCards()
    }

    async validateCTA() {
        await (await this.title).waitForDisplayed()
        await this.getStartedBtn.scrollIntoView({ block: 'center' })
        await (await this.getStartedBtn).validateHref(this.getStartedBtnHrefContent)
        await this.validateCtaButtonAndGoBack(this.getStartedBtn, this.getStartedBtnHrefContent)
        await this.isDisplayed()
    }

    async validateSectionStyle() {
        for (const [index] of (await this.faqAccordionItems).entries()) {
            if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
                //Desktop
                await browser.addStep('Validating question (Desktop) CSS', await this.getFontStyle(await (await this.getQuestionByCardIndex([index + 1]))) == JSON.stringify(this.questionDesktopCss))
                await browser.addStep('Validating answer (Desktop) CSS', await this.getFontStyle(await (await this.getAnswerByCardIndex([index + 1]))) == JSON.stringify(this.answerDesktopCss))
            } else {
                //Mobile
                await browser.addStep('Validating question (Mobile) CSS', await this.getFontStyle(await (await this.getQuestionByCardIndex([index + 1]))) == JSON.stringify(this.questionMobileCss))
                await browser.addStep('Validating answer (Mobile) CSS', await this.getFontStyle(await (await this.getAnswerByCardIndex([index + 1]))) == JSON.stringify(this.answerMobileCss))
            }
        }
    }
}

module.exports = SharedFaq