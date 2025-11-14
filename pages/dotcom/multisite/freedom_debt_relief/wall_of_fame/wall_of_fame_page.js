/**
 * @author drodriguez
 * @date 10-27-2025
*/

const FreedomDebtReliefBasePage = require('../freedom_debt_relief_base_page')
const WallOfFameHeroSection = require('./wall_of_fame_hero_section')
const WallOfFameStoriesSection = require('./wall_of_fame_stories_section')
const WallOfFameHighlightStoriesSection = require('./wall_of_fame_highlights_section')
const WallOfFameWatchStoriesSection = require('./wall_of_fame_watch_stories_section')
const WallOfFameTrustpilotSection = require('./wall_of_fame_trustpilot_section')

class WallOfFamePage extends FreedomDebtReliefBasePage {
    get pagePath() { return '/wall-of-fame' }
    get pageInfo() {
        return {
            title: 'Freedom Debt Relief Customer Debt Payoff Wall of Fame' + super.titleSuffix,
            description: 'Discover inspiring success stories and celebrate outstanding achievements on our Wall of Fame. Join us ' +
                'in honoring excellence and be motivated by real-life accomplishments!',
            canonical: `${this.baseUrl}${this.pagePath}/`
        }
    }

    constructor() {
        super()
        this.wallOfFameHero = new WallOfFameHeroSection()
        this.wallOfFameHighlights = new WallOfFameStoriesSection()
        this.wallOfFameHighlightStoriesSection = new WallOfFameHighlightStoriesSection()
        this.wallOfFameWatchStoriesSection = new WallOfFameWatchStoriesSection()
        this.wallOfFameTrustpilotSection = new WallOfFameTrustpilotSection()

    }

    async pageIsDisplayed() {
        await this.wallOfFameHero.componentIsDisplayed()
        await this.wallOfFameHighlights.componentIsDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.wallOfFameHero,
            this.wallOfFameHighlights,
            this.wallOfFameHighlightStoriesSection,
            this.wallOfFameWatchStoriesSection,
            this.wallOfFameTrustpilotSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.wallOfFameHighlights,
            this.wallOfFameHighlightStoriesSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

}

module.exports = WallOfFamePage