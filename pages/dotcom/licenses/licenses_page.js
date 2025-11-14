/**
 * @author mhuang
 * @date 09-09-2022
*/

const SharedLegalPage = require('../shared_components/shared_legal_page.js')

class LicensesPage extends SharedLegalPage {
    get pagePath() { return '/licenses' }
    get pageInfo() {
        return {
            title: 'Licenses' + this.titleSuffix
        }
    }
    get title() { return $('[data-testid="Licenses"]') }
    get legalContainer() { return ('[data-testid="licenses-vertical-nav-menu-container"]') }
    get legalList() { return $$('[data-testid="licenses-vertical-nav-menu-container"] > li') }
    get legalLinks() { return $$('[data-testid="licenses-vertical-nav-menu-container"] > li > a') }

    // Licenses Section
    get sectionAchieveLicense() { return $('[data-testid*="licenses-subsection-container-Achieve"]') }
    get sectionAchieveLoans() { return $('[data-testid="licenses-subsection-container-Achieve-Loans"]')}
    get sectionAchievePersonalLoans() { return $('[data-testid*="licenses-subsection-container-Achieve-Personal-Loans"]') }

    // Menu Title
    get menuAchieveLicense() { return $('[data-testid="licenses-navbar-item-0"] [data-testid*="licenses-vertical-nav-Achieve"]') }
    get menuAchieveLoans() { return $('[data-testid="licenses-navbar-item-1"] [data-testid*="licenses-vertical-nav-Achieve"]')}
    get menuPersonalLoans() { return $('[data-testid="licenses-navbar-item-1"] [data-testid*="licenses-vertical-nav-Achieve"]') }

    get legalMenu() {
        return {
            Achieve: {
                menuElem: this.menuAchieveLicense,
                sectionElem: this.sectionAchieveLicense,
                titleText: 'Achieve',
                anchor: '#Achieve.com'
            },
            HomeLoans: {
                menuElem: this.menuAchieveLoans,
                sectionElem: this.sectionAchieveLoans,
                titleText: 'Achieve Loans',
                anchor: '#Achieve-Loans',
            },
            PersonalLoans: {
                menuElem: this.menuPersonalLoans,
                sectionElem: this.sectionAchievePersonalLoans,
                titleText: 'Achieve Personal Loans',
                anchor: '#Achieve-Personal-Loans',
            },
        }
    }

    // CSS Style
    async validateCssStyle() {
        //Validating title
        const expCss = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1024 ? this.titleCss : this.titleMobileCss
        await browser.addStep('Validating Title CSS', await this.getFontStyle(await this.title) == JSON.stringify(expCss))

        await this.validateNavigationAndTitlesCSS()
        await this.validateTextsAndLinksCSS()
        await this.validateTableCSS()
    }
}

module.exports = LicensesPage