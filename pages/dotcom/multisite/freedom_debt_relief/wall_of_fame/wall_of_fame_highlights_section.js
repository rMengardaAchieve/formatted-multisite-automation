/**
* @author drodriguez
* @date 10-27-2025
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const contentful = require('../../../../../utils/contentful.js')
const utils = require('../../../../../utils/utils.js')
const JSON_KEYS_AMOUNT_FORMAT = ['totalDebtAmount']
const STORIES_CONTAINER_IDS = {
    storyDetailId: 1,
    firstStory: 2,
    secondStory: 3
}
const { firstStory, secondStory } = STORIES_CONTAINER_IDS

class WallOfFameHighlightsSection extends BasePage {
    get componentName() { return 'FdrWallOfFameHighlightsComponent' }

    async titleContent() { return await contentful.getEntryText('4i2zwhr3lRFOuWrtgfJptH') }
    async subtitleContent() { return await contentful.getEntryText('qEeYTXiiH50ixJMC9gRTC') }
    async highlightsStoriesContent() { return await contentful.getEntryText('2LY1nIypgwTQbfvAkleMcu') }
    async fastestStoriesContent() {
        return await contentful.getEntriesByContentType(
            {
                contentType: 'wwwGraduates',
                skipDraft: true,
                limit: 100,
                filter: { 'fields.isPublic': true },
                sort: 'fields.totalMonths'
            }
        )
    }

    async largestStoriesContent() {
        return await contentful.getEntriesByContentType(
            {
                contentType: 'wwwGraduates',
                skipDraft: true,
                limit: 1,
                filter: { 'fields.isPublic': true },
                sort: '-fields.totalDebtAmount'
            }
        )
    }

    // element selectors
    getContainerTestId() { return '(//*[@data-testid="wall-of-fame-highlights-section"])[2]' }
    // Example for storiesContainerTestId: ((//*[@data-testid="wall-of-fame-highlights-section"][2])/div/div[2]/div/div)[1]
    getStoriesContainerTestId(id = 1) { return `(${this.getContainerTestId()}/div/div[2]/div/div)[${id}]` }

    get titleElem() { return $(`${this.getContainerTestId()}//h2`) }
    get subtitleElem() { return $(`${this.getContainerTestId()}//h2/following-sibling::p`) }

    get storyNameElem() { return $(`${this.getStoriesContainerTestId(1)}/p[1]`) }
    get storyHighlightedElem() { return $(`${this.getStoriesContainerTestId(1)}/p[2]`) }
    get storyCopyElem() { return $(`${this.getStoriesContainerTestId(1)}/p[3]`) }

    // Expected ID 2 or 3
    getStoryDetailElem(id = 2) {
        const storyContainer = this.getStoriesContainerTestId(id)
        return {
            label: $(`${storyContainer}/span`),
            copy: $(`${storyContainer}/p`),
            cta: $(`${storyContainer}/button`)
        }
    }

    getStoryCopy() {
        return {
            viewFullStory: 'View full story'
        }
    }

    async componentIsDisplayed() {
        await this.titleElem.waitForDisplayed()
    }

    async validateContent() {
        await this.componentIsDisplayed()

        // Title content
        await this.titleElem.validateText(await this.titleContent())
        await this.subtitleElem.validateText(utils.removeAdditionalSpacing(await this.subtitleContent()))

        // Validate first story
        //TBD. To find a way on random logic. Will be added later.

        // Verifying second story
        let largestStories = await this.largestStoriesContent()
        let storiesCopy = await this.highlightsStoriesContent()
        storiesCopy = this.interpolateData(storiesCopy.highlights[1], largestStories[0])

        await this.validateStory(storiesCopy, 3)

        this.logger.log('data')
    }

    async validateStory(storiesCopy, storyContainerId = 2) {
        await this.componentIsDisplayed()
        await this.switchStory(storyContainerId)

        // Validate left story box
        await this.storyNameElem.validateText(storiesCopy.title)
        await this.storyHighlightedElem.validateText(storiesCopy.highlight)
        await this.storyCopyElem.validateText(storiesCopy.description)

        // Validate story box
        await this.getStoryDetailElem(storyContainerId).label.validateText(storiesCopy.chipText)
        await this.getStoryDetailElem(storyContainerId).copy.validateText(storiesCopy.message)
        await this.getStoryDetailElem(storyContainerId).cta.validateText(this.getStoryCopy().viewFullStory)
    }

    async switchStory(storyContainerId = firstStory) {
        await $(this.getStoriesContainerTestId(storyContainerId)).waitForDisplayed()
        await $(this.getStoriesContainerTestId(storyContainerId)).moveTo() //Verifying switch story
        await this.getStoryDetailElem(storyContainerId).cta.waitForDisplayed()
        if (storyContainerId === 2) {
            await this.getStoryDetailElem(2).cta.waitForDisplayed()
            await this.getStoryDetailElem(3).cta.waitForDisplayed({ reverse: true })
        } else {
            await this.getStoryDetailElem(2).cta.waitForDisplayed({ reverse: true })
            await this.getStoryDetailElem(3).cta.waitForDisplayed()
        }
    }

    interpolateData(templateObj, dataObj) {
        const regex = /\{([^}]+)\}/g // Matches {key} patterns

        return Object.keys(templateObj).reduce((acc, key) => {
            const templateString = templateObj[key]
            const newString = templateString.replace(regex, (match, placeholderKey) => {
                const value = dataObj[placeholderKey]

                // Return default placeholder if no match
                if (value === undefined || value === null) {
                    return match
                }

                if (JSON_KEYS_AMOUNT_FORMAT.includes(placeholderKey)) {
                    return `$${utils.formatDollarAmount(value)}`
                }

                return value
            })

            acc[key] = newString
            return acc
        }, {})
    }

    async validateCTA() {
        await this.componentIsDisplayed()
        const WallOfFameStoryModal = require('./components/story_detail_modal_component.js')
        const wallOfFameStoryModal = new WallOfFameStoryModal()
        // Verifing story 1
        await this.switchStory(firstStory)
        await this.getStoryDetailElem(firstStory).cta.click()
        await wallOfFameStoryModal.componentIsDisplayed()
        await wallOfFameStoryModal.closeModal()

        // Verifing story 2
        await this.switchStory(secondStory)
        await this.getStoryDetailElem(secondStory).cta.click()
        await wallOfFameStoryModal.componentIsDisplayed()
        await wallOfFameStoryModal.closeModal()
    }
}

module.exports = WallOfFameHighlightsSection

