/**
* @author drodriguez
* @date 10-24-2025
*/

const BasePage = require('../dotcom_base_page.js')

class SharedGlossaryComponent extends BasePage {
    get componentName() { return 'SharedGlossaryComponent' }
    get pagePath() { return '/glossary' }

    get title() { return $('[data-testid="glossary-title"]') }
    get letterTitles() { return $$('[data-testid*=glossary-letter]') }
    get termTitles() { return $$('[data-testid=apple-app-store-btn]') }
    get termDescriptions() { return $$('[data-testid*=glossary-term-definition]') }

    get titleContent() { return 'Financial Term Glossary' }

    //Method
    async componentIsDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    getUniqueLettersFromTerms(entriesArray) {
        const allLetters = entriesArray.map(entry => entry.letter)
        const uniqueLettersSet = new Set(allLetters)
        const uniqueLettersArray = Array.from(uniqueLettersSet)

        return uniqueLettersArray
    }

    async validateContent() {
        await this.componentIsDisplayed()

        // Validate Title
        await this.title.validateText(await this.titleContent)
        const terms = await this.getGlossaryTerms()
        const uniqueLetters = this.getUniqueLettersFromTerms(terms)

        for (const [index, letter] of await this.letterTitles.entries()) {
            await letter.validateText(uniqueLetters[index])
        }

        // Verifying Letters and Terms are displayed
        for (const [index, termTitle] of await this.termTitles.entries()) {
            await termTitle.validateText(terms[index].title)
        }

        // Verifying terms definition are displayed
        for (const [index, termSummary] of await this.termDescriptions.entries()) {
            await termSummary.validateText((terms[index].summary).replace(/\.\s+$/, '.')) // Replacing additional spacing or line jump
        }

    }

    async validateCTA() {
        await this.componentIsDisplayed()
        const terms = await this.getGlossaryTerms()

        // Verifying link href for each term
        for (const [index, termTitle] of await this.termTitles.entries()) {
            await termTitle.validateHref(`${this.pagePath}/${terms[index].letter.toLowerCase()}/${terms[index].slug}`)
        }

        // Verifying redirection looks good for the first one
        const firstTerm = await this.termTitles[0]
        await firstTerm.click()
    }
}

module.exports = SharedGlossaryComponent
