/**
* @author mhuang
* @date 04-08-2024
*/

const BasePage = require('../dotcom_base_page.js')

class SharedARCloser extends BasePage {
    get componentName() { return 'SharedARCloser' }

    // element selectors
    get closerSection() { return ('[data-testid="ARCloser_section"]') }
    get title() { return $(`${this.closerSection} [data-testid="pd-item-title"]`) }
    get eyebrow() { return $(`${this.closerSection} [data-testid="pd-item-eyebrow"]`) }
    get listItems() { return $$('[data-testid="ar-icon-list-item"]') }
    get buttonLink() { return $('a:has([data-testid="ar-closer-cta"])') }
    get button() { return $('[data-testid="ar-closer-cta"]') }
    get buttonText() { return $('[data-testid="ar-closer-cta"] > p') }

    async validateContent() {
        await $(this.closerSection).scrollIntoView({ block: 'center' })
        /*
        * For this section there's an animation which might result in
        * the getText() function to return ''. This wait is to force
        * wait until there's some data
        */
        await browser.waitUntil(async () => {
            const text = await this.eyebrow.getText()
            return text.trim().length > 0
        }, {
            timeout: 5000,
            timeoutMsg: 'Eyebrow element took too long to load'
        })
        /*
        * using await this.eyebrow.validateText(await this.eyebrowContent())
        * leads to failure because page text is written in all caps
        * but contentful text is lowercase, so we're forcing it to be all CAPS
        */
        const eyebrowText = await this.eyebrowContent()
        await this.eyebrow.validateText(eyebrowText.toUpperCase())

        await this.title.validateText(await this.titleContent())

        // Validating the list items text
        const gridContent = await this.gridContent()
        for (const [index, listItem] of (await this.listItems).entries()) {
            await listItem.validateText(gridContent[index].textContent)
        }

        if (await this.button.isExisting()) {
            await this.button.validateText((await this.buttonContent()).text)
        }
    }

    async validateCTA() {
        await this.scrollThroughPageToGetElementsLoaded()
        await $(this.closerSection).scrollIntoView({ block: 'center' })
        let buttonContent
        if (await this.button.isExisting()) {
            buttonContent = await this.buttonContent()
            await this.validateCtaButtonAndGoBack(await this.button, buttonContent.href)
        }
    }
}

module.exports = SharedARCloser