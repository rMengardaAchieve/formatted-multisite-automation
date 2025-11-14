/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')

class FaqSectionPage {

    // Selectors
    getFaqRowsDetailsLocator() { return '[data-testid="faq-row"] [class*="FAQ_accordion-details"]' }

    get faqTitle() { return $('div[class*=FAQ_header] > span') } // Required data-testIds
    get faqItemQuestions() { return $$('[data-testid="faq-row"] [class*=MuiTypography-ascendLabelLg]') }
    get faqItemsAnswers() { return $$(this.getFaqRowsDetailsLocator()) }
    get faqItemsLinkCopy() { return $$(`${this.getFaqRowsDetailsLocator()} [class*="FAQ_source"]`) }
    get faqItemsLinkAnchor() { return $$(`${this.getFaqRowsDetailsLocator()} [class*="FAQ_source"] > a`) }
    get faqItemLinkHelper() { return $('(//span[contains(@class,"FAQ_source")])[1]') } //Helper to wait FAQ is fully loaded

    get faqItems() { return $('div[class*=FAQ_faq-container] > div:not([class*=FAQ_header])') } //Required data-testIds
    getFaqSource() { return 'Source: vantagescore.com' }

    // Text
    get faqTitleCopy() { return 'FAQ' }
    get faqContent() {
        return [
            {
                question: 'What is credit utilization?',
                content: {
                    items: [
                        'Credit utilization is your total balance compared to your credit limits. High balances or maxing out credit can lower your score.',
                        'Revolving credit like credit cards and installment loans like personal loans are included in credit utilization.',
                        'Improve credit utilization by: Keeping your balances low or increasing your credit limits.VantageScore recommends using 30 % or less of your credit for good credit'
                    ]
                },
                source: {
                    text: this.getFaqSource(),
                    link: 'https://www.vantagescore.com/consumers/how-credit-scores-work/'
                }
            },
            {
                question: 'How to improve my credit score?',
                content: {
                    items: [
                        'Before you can improve your credit, it helps to know what makes up your score, so you know what helps and hurts it.',
                        'Vantage 3.0 scores are based on six credit factors:',
                        'Payment history: 40% of your credit score. Whether you make your payments on time.',
                        'Improve it by: Making on - time payments.Catch up on late or missed payments that could hurt your score.',
                        'Depth of credit: 21%. The average age of your accounts and types of credit.',
                        'Improve it by: Keeping older accounts and different types of credit on your report. These include revolving credit like credit cards and installment debt like personal loans.',
                        'Credit utilization: 20%. Your credit balances compared to your credit limits.',
                        'Improve it by: Keeping credit card balances low. VantageScore recommends using 30% or less of your credit for good credit.',
                        'Recent credit: 11%. Recently opened credit accounts and hard inquiries.',
                        'Improve it by: Avoiding too many new credit accounts opened in a short period.',
                        'Balances: 5%. Total balances left on all your credit accounts.',
                        'Improve it by: Maintaining low balances on your cards.',
                        'Available credit: 3%. How much revolving credit is available.',
                        'Improve it by: Having a larger amount of available credit.'
                    ]
                },
                source: {
                    text: this.getFaqSource(),
                    link: 'https://www.vantagescore.com/press_releases/the-complete-guide-to-your-vantagescore/'
                }
            }
        ]
    }

    async isDisplayed() {
        await this.faqTitle.waitForExist()
        await this.faqTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.faqTitle.waitForExist({ reverse: true })
        await this.faqTitle.waitForDisplayed({ reverse: true })
    }

    async validateFaqContent() {
        await this.isDisplayed()
        await this.faqTitle.validateText(this.faqTitleCopy)

        //FAQ QUESTIONS
        for (const [index, elem] of await this.faqItemQuestions.entries()) {
            await elem.click() //Opening FAQ
            await elem.validateText(this.faqContent[index].question)
            logger.log(await elem.getText())
        }
        //ITEMS (TO DO. Need to add few locators here)
        /*
        for (const elem of await this.faqItemsAnswers.values()) {
            logger.log(await elem.getText())
        }
        */

        //Verifying Links
        await this.verifyFaqLinks()
    }

    async verifyFaqLinks() {
        //Verifying full text
        await this.isDisplayed()
        await this.waitForFaqLinksAreLoaded()
        for (const [index, elem] of await this.faqItemsLinkCopy.entries()) {
            logger.log(`Comparing::: ${this.faqContent[index].source.text} == ${(await elem.getText()).replace(/(\n|\n)/gm, ' ')}`)

            await browser.addStep('Validating FAQ footer link: ', this.faqContent[index].source.text == (await elem.getText()).replace(/(\n|\n)/gm, ' '))
        }

        //Verifying Anchor attributes
        for (const [index, elem] of await this.faqItemsLinkAnchor.entries()) {
            logger.log(`Comparing attributes::: ${this.faqContent[index].source.text} == ${await elem.getText()}`)
            await elem.validateAttribute('href', this.faqContent[index].source.link)
            await elem.validateAttribute('target', '_blank')
        }
    }

    async waitForFaqLinksAreLoaded() {
        //Waiting to get FAQ fully loaded
        await browser.waitUntil(async () => {
            return await this.faqItemLinkHelper.getText() != ''
        })
    }
}

module.exports = FaqSectionPage