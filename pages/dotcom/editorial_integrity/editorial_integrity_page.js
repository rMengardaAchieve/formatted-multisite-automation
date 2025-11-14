/**
 * @author rmengarda
 * @date 07-28-2025
*/

const SharedLegalPage = require('../shared_components/shared_legal_page.js')

class EditorialIntegrityPage extends SharedLegalPage {

    get pagePath() { return '/editorial-integrity' }
    get pageInfo() {
        return {
            title: 'Achieve’s commitment to editorial integrity' + this.titleSuffix
        }
    }

    get legalList() { return $$('[data-testid="editorial-integrity-vertical-nav-menu-container"] > li') }
    get legalLinks() { return $$('[data-testid="editorial-integrity-vertical-nav-menu-container"] > li > a') }

    //Menu Title
    getMenuByName(name) { return `[data-testid*="editorial-integrity-vertical-nav-${name}"]` }
    get menuOurMission() { return $(this.getMenuByName('Our Mission')) }
    get menuOurCommitment() { return $(this.getMenuByName('Our Commitment To You')) }

    //policy body section
    getSectionByTitleName(name) { return `[data-testid*="editorial-integrity-subsection-container-${name}"]` }
    get sectionOurMission() { return $(this.getSectionByTitleName('Our-Mission')) }
    get sectionOurCommitment() { return $(this.getSectionByTitleName('Our-Commitment-To-You')) }

    get legalMenu() {
        return {
            ourMission: {
                menuElem: this.menuOurMission,
                sectionElem: this.sectionOurMission,
                titleText: 'Our Mission',
                anchor: '#Our-Mission'
            },
            ourCommitment: {
                menuElem: this.menuOurCommitment,
                sectionElem: this.sectionOurCommitment,
                titleText: 'Our Commitment To You',
                anchor: '#Our-Commitment-To-You'
            }
        }
    }
}

module.exports = EditorialIntegrityPage