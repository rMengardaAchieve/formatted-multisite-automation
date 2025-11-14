/**
 * @author mhuang
 * @date 10-21-2022
*/

const BasePage = require('../dotcom_base_page.js')
const MSHero = require('./ms_hero_page.js')
const MSIntro = require('./ms_intro_page.js')
const MSFeaturedStory = require('./ms_featured_story_page.js')
const MSStoryBlocks = require('./ms_story_blocks_page.js')
const MSCarousel = require('./ms_carousel_page.js')
const MSCloserStatement = require('./ms_closer_statement_page.js')

class MemberStoriesPage extends BasePage {
    get pagePath() { return '/about/member-stories' }
    get pageInfo() {
        return {
            title: 'Member Stories | Achieve'
        }
    }

    constructor() {
        super()
        this.heroVideoSection = new MSHero()
        this.introSection = new MSIntro()
        this.featuredStorySection = new MSFeaturedStory()
        this.storyBlocksSection = new MSStoryBlocks()
        this.storyCarouselSection = new MSCarousel()
        this.closerStatementSection = new MSCloserStatement()
    }

    //Methods
    async isDisplayed() {
        await this.heroVideoSection.isDisplayed()
    }

    async validateMemberStoriesStaticContent() {
        const sections = [
            this.heroVideoSection,
            this.introSection,
            this.featuredStorySection,
            this.storyBlocksSection,
            this.storyCarouselSection,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.heroVideoSection,
            this.storyCarouselSection,
            this.storyBlocksSection,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validationMemberStoriesCssStyle() {
        const sections = [
            this.heroVideoSection,
            this.introSection,
            this.featuredStorySection,
            this.storyBlocksSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }
}

module.exports = MemberStoriesPage