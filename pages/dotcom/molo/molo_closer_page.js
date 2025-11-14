/**
* @author mhuang
* @date 02-16-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedARCloser = require('../shared_components/shared_ar_closer.js')

class MoloCloser extends SharedARCloser {
    // contentful db
    async titleContent() { return contentful.getEntryText('33AxQ2kjrHU5V05vsT18qY') }
    async eyebrowContent() { return contentful.getEntryText('OlclRGCJ857EzBKbd70Uw') }
    async gridContent() { return contentful.getEntryText('6JqQi79hFho0DfrGtLq4AM') }
    async googleButtonContent() { return contentful.getEntryText('6UojSTIG8M6zQx3sEBYnDh') }
    async appleButtonContent() { return contentful.getEntryText('1rKTeOO2fqXZeXhWJ1I1An') }

    // unique element selectors
    get appleButton() { return $(`${this.closerSection} [data-testid="apple-app-store-btn"]`) }
    get googleButton() { return $(`${this.closerSection} [data-testid="google-app-store-btn"]`) }
    get appleLink() { return 'https://apps.apple.com/us/app/achieve-molo-money-left-over/id1645182043' }
    get googleLink() { return 'https://play.google.com/store/apps/details?id=com.achieve.molo.production' }
    // unique methods
    async validateCTA() {
        // Call the parent method to validate the common elements first
        await super.validateCTA()

        // Validate Google Play and App Store buttons
        const appleHref = (await this.appleButton.getAttribute('href')).split('?')[0]
        const googleHref = (await this.googleButton.getAttribute('href')).split('&')[0]

        await browser.addStep('Validating Apple button href', appleHref == this.appleLink)
        await browser.addStep('Validating Google button href', googleHref == this.googleLink)
    }
}

module.exports = MoloCloser