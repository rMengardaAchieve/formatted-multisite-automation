/**
 * @author drodriguezFDR
 * @date 07-01-2022
*/

const SharedLegalPage = require('../shared_components/shared_legal_page.js')

class PoliciesPage extends SharedLegalPage {

    get pagePath() { return '/policies' }
    get pageInfo() {
        return {
            title: 'Policies' + this.titleSuffix
        }
    }

    get legalContainer() { return $('[data-testid="policies-vertical-nav-menu-container"]') }
    get legalList() { return $$('[data-testid="policies-vertical-nav-menu-container"] > li') }
    get legalLinks() { return $$('[data-testid="policies-vertical-nav-menu-container"] > li > a') }

    //Policies Content
    get privacyContent() { return $('[data-testid="subsection-container-Privacy-Policy"]') }

    //Menu Title
    getPolicyMenuByName(name) { return `[data-testid*="policies-vertical-nav-${name}"]` }
    get menuPrivacyPolicy() { return $(this.getPolicyMenuByName('Privacy')) }
    get menuTermsOfUse() { return $(this.getPolicyMenuByName('Terms Of Use')) }
    get menuCaPrivacy() { return $(this.getPolicyMenuByName('CA Privacy')) }
    get menuCaDoNotSell() { return $(this.getPolicyMenuByName('CA Do')) }
    get menuAdaDisclosure() { return $(this.getPolicyMenuByName('ADA')) }
    get menuAffiliatedDisclosure() { return $(this.getPolicyMenuByName('Affiliate')) }
    get menuElectronicConsent() { return $(this.getPolicyMenuByName('Electronic')) }
    get menuDisclosures() { return $(this.getPolicyMenuByName('Disclosures')) }

    //policy body section
    getPolicySectionByTitleName(name) { return `[data-testid*="policies-subsection-container-${name}"]`}
    get sectionPrivacyPolicy() { return $(this.getPolicySectionByTitleName('Privacy-Policy')) }
    get sectionTermsOfUse() { return $(this.getPolicySectionByTitleName('Terms-Of-Use')) }
    get sectionCaPrivacy() { return $(this.getPolicySectionByTitleName('CA-Privacy')) }
    get sectionAdaDisclosure() { return $(this.getPolicySectionByTitleName('ADA-Disclosure')) }
    get sectionAffiliateDisclosure() { return $(this.getPolicySectionByTitleName('Affiliated-Business-Arrangement-Disclosure')) }
    get sectionElectronicConsent() { return $(this.getPolicySectionByTitleName('Electronic-Consent-Agreement')) }
    get sectionDisclosures() { return $(this.getPolicySectionByTitleName('Disclosures')) }

    get legalMenu() {
        return {
            privacy: {
                menuElem: this.menuPrivacyPolicy,
                sectionElem: this.sectionPrivacyPolicy,
                titleText: 'Privacy',
                anchor: '#Privacy-Policy'
            },
            CaPrivacy: {
                menuElem: this.menuCaPrivacy,
                sectionElem: this.sectionCaPrivacy,
                titleText: 'California Privacy Disclosures',
                anchor: '#CA-Privacy'
            },
            termsOfUse: {
                menuElem: this.menuTermsOfUse,
                sectionElem: this.sectionTermsOfUse,
                titleText: 'Terms of Use',
                anchor: '#Terms-Of-Use'
            },
            AdaDisclosure: {
                menuElem: this.menuAdaDisclosure,
                sectionElem: this.sectionAdaDisclosure,
                titleText: 'ADA Disclosure',
                anchor: '#ADA-Disclosure'
            },
            AffiliatedBusiness: {
                menuElem: this.menuAffiliatedDisclosure,
                sectionElem: this.sectionAffiliateDisclosure,
                titleText: 'Affiliated Business Arrangement Disclosure',
                anchor: '#Affiliated-Business-Arrangement-Disclosure'
            },
            ElectronicConsent: {
                menuElem: this.menuElectronicConsent,
                titleElem: this.titleElectronicConsent,
                sectionElem: this.sectionElectronicConsent,
                titleText: 'Electronic Consent Agreement',
                anchor: '#Electronic-Consent-Agreement'
            },
            Disclosures: {
                menuElem: this.menuDisclosures,
                sectionElem: this.sectionDisclosures,
                titleText: 'Disclosures',
                anchor: '#Disclosures'
            }
        }
    }

    //Methods
}

module.exports = PoliciesPage