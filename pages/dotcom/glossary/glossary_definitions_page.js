/**
* @author drodriguez
* @date 10-24-2025
*/

const contentful = require('../../../utils/contentful.js')
const FIELDS_TO_SELECT = [
    'fields.website',
    'fields.name',
    'fields.title',
    'fields.slug',
    'fields.summary',
    'fields.letter'
]

const { WEBSITE_ACHIEVE } = require('../../../data/constants/websites.js')
const SharedGlossaryComponent = require('../shared_components/shared_glossary_component.js')
const GLOSSARY_FILTERS = { 'fields.website': WEBSITE_ACHIEVE }

class GlossaryDefinitionsPage extends SharedGlossaryComponent {

    // contentful db
    async glossaryTitleContent() { return contentful.getEntryText('5f6FMovWuz0fWdaXnQLYm8') }
    async glossaryTermContent() {
        return await contentful.getEntriesByContentType(
            {
                contentType: 'glossaryTermContent',
                fieldsToSelect: FIELDS_TO_SELECT,
                filter: GLOSSARY_FILTERS,
                sort: 'fields.name,-sys.updatedAt'
            }
        )
    }

    getGlossaryLetter(letter) { return $(`[data-testid=glossary-vertical-nav-menu-container] a[href="#${letter}"]`) }
    get letterGDefinitionExample() {
        return {
            elem: $('[data-testid="glossary-term-garnishment"]'),
            title: 'Garnishment',
            definition: 'Garnishment is a legal process that allows a creditor to take money from your paychecks or ' +
                'bank account to satisfy a judgment for a debt.'
        }
    }

    async getGlossaryTerms() {
        return await this.glossaryTermContent()
    }

    async verifyLetterScrollBar(letter = 'G') {
        await this.componentIsDisplayed()
        await browser.addStep('verifyLetterScrollBar | Verifying term is not displayed on viewport',
            !await this.letterGDefinitionExample.elem.isDisplayedInViewport()
        )
        await (await this.getGlossaryLetter(letter)).scrollIntoView()
        await this.getGlossaryLetter(letter).click()
        await browser.addStep('verifyLetterScrollBar | Verifying term is not displayed on viewport',
            await this.letterGDefinitionExample.elem.isDisplayedInViewport()
        )
    }
}

module.exports = GlossaryDefinitionsPage