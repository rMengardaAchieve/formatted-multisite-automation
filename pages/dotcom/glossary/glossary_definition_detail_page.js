/**
* @author drodriguez
* @date 10-24-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const contentful = require('../../../utils/contentful.js')
const FIELDS_TO_SELECT = [
    'fields.name',
    'fields.title',
    'fields.slug',
    'fields.summary',
    'fields.letter'
]

class GlossaryDefinitionDetailPage {

    // contentful db
    async glossaryTitleContent() { return contentful.getEntryText('5f6FMovWuz0fWdaXnQLYm8') }
    async glossaryTermContent() {
        return await contentful.getEntriesByContentType(
            { contentType: 'glossaryTermContent', fieldsToSelect: FIELDS_TO_SELECT })
    }

    async getGlossaryTerms() {
        const terms = await this.glossaryTermContent()
        logger.log(`Glossary Terms fetched: ${terms.fields.termList.length}`)
    }

}

module.exports = GlossaryDefinitionDetailPage