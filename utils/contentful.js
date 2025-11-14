/**
 * @author mhuang
 * @date 11-11-22
 */

const contentful = require('contentful')
const { getEnvironmentConfig } = require('../data/dotcom/contentful_config.js')
const utils = require('./utils.js')
const { CONTENT_TYPES, AUTHOR_LIMIT_DEFAULT } = require('../utils/contentful_constants.js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const { WEBSITE_ACHIEVE } = require('../data/constants/websites.js')
const ACHIEVE_WEBSITE_FILTERS = { 'fields.website': WEBSITE_ACHIEVE }
const NODE_TYPES = {
    text: 'text',
    hyperlink: 'hyperlink'
}

let client

async function initializeContentfulIfRequired() {
    if (client == undefined) {
        const config = await getEnvironmentConfig()
        client = contentful.createClient(config)
    }
}

const frontEndGlobalVarEntryId = '47ciq2dlRttqn8OzEFD26z'

module.exports = {
    /*
        Content Type                Path to text content
        --------------------------------------------------------------------------------
        lInk                        text: entry.fields.linkText.content[0].content[0].value
                                    href: entry.fields.linkHref

        faqSet                      Q: entry.fields.question.content[0].content[0].value
                                    A: answer: entry.fields.answer.content[0].content[0].value 
                                    
        richText                    entry.fields.textContent.content[0].content[0].value
        
        videoDialog                 entry.fields.fields.title                  
    */

    /**
    * This method will return an array with each entry fields. Helpful to retrieve all stories or glossaries searching by content-type 
    * @param {JSON} param0
        * @param {String} contentType: Content type to get all entries. E.g: wwwGraduates, glossaryTermContent
        * @param {Boolean} skipDraft: true/false if we want to get draft content as well
        * @param {Array} fieldsToSelect To limit fields to get. Helpful for biggest entries E.g['fields.website','fields.name','fields.title']
        * @param {Integer} limit: Limit contentful entries. Max by Contentful API = 1000
        * @param {JSON} filter: Filters to use on the call. E.g: { 'fields.isPublic': true, 'fields.premiumDescription[exists]': true
        * @param {String} sort: String setting sort way. E.g '-fields.endDate,fields.totalDebtAmount' (endData DESC, totalDebtAmount ASC)
    * @returns 
    */
    async getEntriesByContentType({ contentType, skipDraft = true, fieldsToSelect = [], limit = 500, filter = null, sort = null }) {
        await initializeContentfulIfRequired()
        let payload = {
            content_type: contentType,
            limit: limit
        }

        // Filtering fields
        if (filter != null) { payload = { ...payload, ...filter } }
        if (sort != null) { payload = { ...payload, ...{ 'order': sort } } }
        if (fieldsToSelect.length > 0) {
            payload = { ...payload, ...{ select: fieldsToSelect.join(',') } }
        }

        if (skipDraft) { payload = { ...payload, ...{ 'sys.publishedAt[exists]': true } } }

        const entry = await client.getEntries(payload)
        logger.log(`Fetched Contentful by Content Type: ${contentType}`)
        return entry.items.map(item => item.fields)
    },

    async getEntryText(entryID, { hasMultipleContent = false } = {}) {
        await initializeContentfulIfRequired()
        const entry = await client.getEntry(entryID)
        const contentTypeId = entry.sys.contentType.sys.id

        switch (contentTypeId) {
            case 'lInk':
                return this.getLink(entry)
            case 'richText': {
                let items = []

                if (entry.fields.textContent.content.length > 1) {
                    for (const item of entry.fields.textContent.content) {
                        // Handling multiple content (Some richText has hyperlinks inside and we are going to retrieve this data too.)
                        if (item.content.length > 1 && hasMultipleContent) {
                            for (const subItem of item.content) {
                                if (this.getDataByNodeType(subItem, subItem.nodeType) !== null) {
                                    items.push(this.getDataByNodeType(subItem, subItem.nodeType))
                                }
                            }
                        } else {
                            if (item.content[0].value != '') {
                                items.push(item.content[0].value)
                            }
                        }
                    }
                    if (items.length === 1) { return items[0] }
                    return items
                }
                return await this.mapFrontEndGlobalVars(entry.fields.textContent.content[0].content[0].value)
            }
            case 'colorRichText':
                return entry.fields.textContent.content[0].content[0].value
            case 'videoDialog':
                return entry.fields.fields.title
            case 'emailForm':
                return {
                    title: entry.fields.titleText,
                    mailTopics: entry.fields.mailTopics.topicList,
                    sentTitle: entry.fields.sentTitle,
                    sentError: entry.fields?.sentError || null,
                }
            case 'standardCard':
                return entry.fields.cardText.content[0].content[0].value
            case 'grid':
                return await this.getCardGrid(entry)
            case 'carousel':
                return await this.getCarouselGrid(entry)
            case 'moloSectionFeature':
                return {
                    title: entry.fields.title.content[0].content[0].value,
                    header: entry.fields.header.content[0].content[0].value,
                    content: entry.fields.content.content[0].content[0].value,
                }
            case 'jsonField':
                return entry.fields.jsonContent
            case 'pageSection':
                return await this.getPageSection(entry)
            case 'iconCardItem':
                return entry.fields.description
            case 'videoModal':
                return {
                    text: entry.fields.title,
                    href: entry.fields.source,
                }
            default:
                break
        }
    },

    async getFAQs(faqSetsEntryID) {
        await initializeContentfulIfRequired()
        const entry = await client.getEntry(faqSetsEntryID)
        let faq = []
        for (const faqSet of entry.fields.faqSets) {
            faq.push(
                {
                    question: faqSet.fields.question.content[0].content[0].value,
                    answer: faqSet.fields.answer.content[0].content[0].value
                }
            )
        }

        return faq
    },

    async getCardGrid(entry) {
        await initializeContentfulIfRequired()
        return await this.getChildData(entry.fields.gridItems)
    },

    async getCarouselGrid(entry) {
        await initializeContentfulIfRequired()
        return await this.getChildData(entry.fields.carouselItems, 'carousel')
    },

    async getChildData(entriesObj, contentType) {
        await initializeContentfulIfRequired()
        let childCards = []
        for (const card of entriesObj) {
            let tmpCard = {}
            //Title Handle
            if (card.fields == undefined) continue // Handles items that are in draft mode in contentful
            if (card.fields.cardTitleText?.content[0].content[0].value !== undefined) Object.assign(tmpCard, { ['cardTitle']: card.fields.cardTitleText.content[0].content[0].value.trim() })
            else if (typeof card.fields.title == 'string') Object.assign(tmpCard, { ['cardTitle']: card.fields.title.trim() })
            else if (card.fields.title?.content[0].content[0].value !== undefined) Object.assign(tmpCard, { ['cardTitle']: card.fields.title.content[0].content[0].value.trim() })

            //SubTitle Handle
            if (card.fields.cardSubtitleText?.content[0].content[0].value !== undefined) Object.assign(tmpCard, { ['cardSubtitle']: card.fields.cardSubtitleText.content[0].content[0].value.trim() })

            //Text handle
            if (contentType === 'carousel') {
                for (const [index, item] of card.fields.cardText.content.entries()) {
                    Object.assign(tmpCard, { [`cardText${index}`]: item.content[0].value.trim() })
                }
            } else {
                if (card.fields.cardText?.content[0].content[0]?.value !== undefined) Object.assign(tmpCard, { ['cardText']: card.fields.cardText.content[0].content[0].value.trim() })
                else if (card.fields.text?.content[0]?.content[0]?.value !== undefined) Object.assign(tmpCard, { ['cardText']: card.fields.text.content[0].content[0].value.trim() })
                else if (card.fields.subtitle?.content[0].content[0].value !== undefined) Object.assign(tmpCard, { ['cardText']: card.fields.subtitle?.content[0].content[0].value.trim() })
            }

            // Button handle
            if (card.fields.cardLink?.sys !== undefined) Object.assign(tmpCard, { ['buttonContent']: this.getLink(await client.getEntry(card.fields.cardLink.sys.id)) })
            else if (card.fields?.link?.sys !== undefined) Object.assign(tmpCard, { ['buttonContent']: this.getLink(await client.getEntry(card.fields.link.sys.id)) })

            // Secondary Button Handle
            if (card.fields.secondaryCardLink?.sys !== undefined) Object.assign(tmpCard, { ['secondaryButtonContent']: this.getLink(await client.getEntry(card.fields.secondaryCardLink.sys.id)) })

            // Author handle
            if (card.fields.author !== undefined && card.fields.author != '') Object.assign(tmpCard, { ['author']: card.fields.author.trim() })

            // Description Handle
            if (card.fields.description !== undefined) Object.assign(tmpCard, { ['description']: card.fields.description.trim() })

            // Eyebrow Handle
            if (typeof card.fields.eyebrow == 'string') Object.assign(tmpCard, { ['eyebrow']: card.fields.eyebrow.trim() })
            else if (card.fields.eyebrow?.content[0].content[0].value !== undefined) Object.assign(tmpCard, { ['eyebrow']: card.fields.eyebrow.content[0].content[0].value.trim() })

            // Icon Card Handle 
            if (card.fields.iconCardItem !== undefined) {
                let text = []
                for (const cardItem of card.fields.iconCardItem) {
                    text.push(await this.getEntryText(cardItem.sys.id))
                }
                Object.assign(tmpCard, { ['iconCardItem']: text })
            }

            // VideoDialog Handle
            if (card.fields.videoDialog?.sys !== undefined) Object.assign(tmpCard, { ['videoDialogContent']: await this.getEntryText(card.fields.videoDialog.sys.id) })

            // Message Handle
            if (card.fields.message?.content[0].content[0].value !== undefined) { Object.assign(tmpCard, { ['message']: card.fields.message.content[0].content[0].value.trim() }) }
            if (card.fields.disclaimer?.content[0].content[0].value !== undefined) { Object.assign(tmpCard, { ['disclaimer']: card.fields.disclaimer.content[0].content[0].value.trim() }) }

            // Rich Text Handle
            if (card.fields.textContent !== undefined) { Object.assign(tmpCard, { ['textContent']: card.fields.textContent.content[0].content[0].value.trim() }) }
            childCards.push(tmpCard)
        }

        await this.mapFrontEndGlobalVars(childCards)

        return childCards
    },

    getLink(entry) {
        return (
            {
                text: entry.fields.linkText.content[0].content[0].value,
                href: entry.fields.linkHref,
            }
        )
    },

    getDataByNodeType(nodeObj, type) {
        switch (type) {
            case NODE_TYPES.text:
                if (nodeObj.value !== '') {
                    return nodeObj.value
                }
                return null
            case NODE_TYPES.hyperlink:
                return {
                    text: nodeObj.content[0].value,
                    href: nodeObj.data.uri,
                }
            default:
                return null
        }
    },

    async getPageSection(entry) {
        let arr = []
        if ((entry.fields.uiComponent).includes('ArticlesCarousel')) {
            for (let content of entry.fields.relatedContent) {
                arr.push({
                    title: content.fields.title,
                    primaryCategory: content.fields.primaryCategory,
                    slug: content.fields.slug,
                    subTitle: utils.limitStringLength(content.fields.mainBody.content[0].content[0].value),
                    hook: content.fields.hook
                })
            }
        } else if ((entry.fields.uiComponent).includes('MoloSection')) {
            for (let content of entry.fields.sectionContents) {
                arr.push(await this.getEntryText(content.sys.id))
            }
        }
        return arr
    },

    async mapFrontEndGlobalVars(item) {
        const frontEndGlobalVars = await this.getEntryText(frontEndGlobalVarEntryId)
        if (typeof item === 'object') {
            for (const obj of item) {
                Object.keys(obj).forEach(key => {
                    if (typeof obj[key] === 'string' && obj[key].includes('[ACX-')) {
                        obj[key] = frontEndGlobalVars[obj[key].replace(/\[|\]/g, '')]
                    }
                })
            }
        } else if (typeof item === 'string') {
            if (item.includes('[ACX-')) {
                item = frontEndGlobalVars[item.replace(/\[|\]/g, '')]
            }
        }

        return item
    },

    async fetchAuthors(skip = 0) {
        await initializeContentfulIfRequired()
        return client.getEntries({
            ...{
                content_type: CONTENT_TYPES.AUTHOR,
                order: 'fields.authorName',
                skip: skip,
                limit: AUTHOR_LIMIT_DEFAULT,
            }, ...ACHIEVE_WEBSITE_FILTERS
        })
    },

    async fetchAuthorByAuthorName(authorName) {
        await initializeContentfulIfRequired()
        return client.getEntries({
            content_type: CONTENT_TYPES.AUTHOR,
            'fields.authorName': authorName,
        })
    },

    async fetchArticlesByAuthor(authorName) {
        const query =
            `
                query FetchArticlesByAuthorSorted($authorName: String!) {
                    longFormContentCollection(
                        where: { author: { authorName: $authorName } }
                        limit: 5
                        order: publishDate_DESC
                    ) {
                        items {
                        slug
                        publishDate
                        author {
                            authorName
                        }
                    }
                }   
            }`

        const config = await getEnvironmentConfig()

        const response = await fetch(
            `https://graphql.contentful.com/content/v1/spaces/${config.space}/environments/${config.environment}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${config.accessToken}`,
                },
                body: JSON.stringify({
                    query,
                    variables: { authorName },
                }),
            }
        )

        const data = await response.json()
        return data.data.longFormContentCollection.items
    }
}

