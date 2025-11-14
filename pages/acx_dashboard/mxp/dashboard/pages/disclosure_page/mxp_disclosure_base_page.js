/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const AcxMxpBasePage = require('../../mxp_overview_base_page')

class MXPDisclosuresPage extends AcxMxpBasePage {

    constructor(email) {
        super(email)
        this.email = email
    }

    get pagePath() { return `${super.pagePath}/disclosures` } //TODO: Disclosures is a page component that has 3 different routes (like articles)

    get backBtn() { return $('[class*=Disclosure_back-link] a') }
    get title() { return $('[class*=Disclosure_title] span') }

    // Disclosure Methods

}

module.exports = MXPDisclosuresPage