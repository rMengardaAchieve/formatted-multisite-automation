/**
* @author drodriguez
* @date 10-27-2025
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const contentful = require('../../../../../utils/contentful.js')
const dayjs = require('dayjs')
const utc = require('dayjs/plugin/utc')
dayjs.extend(utc)

class WallOfFameStoriesSection extends BasePage {
    get componentName() { return 'FdrWallOfFameStoriesComponent' }

    async titleContent() { return await contentful.getEntryText('3XPQhX5u2oTAVp4wqJ8rdE') }
    async subtitleContent() { return await contentful.getEntryText('3GihXk53jn1krU48Rm3DS5') }
    async footerContent() { return await contentful.getEntryText('6xLBKk5pEPBdbRy60C02tu') }
    async storiesContent() {
        return await contentful.getEntriesByContentType(
            {
                contentType: 'wwwGraduates',
                skipDraft: true,
                limit: 500,
                filter: { 'fields.isPublic': true, 'fields.premiumDescription[exists]': true },
                sort: '-fields.endDate,-fields.totalDebtAmount'
            }
        )
    }

    // element selectors
    getContainerTestId() { return '[data-testid="wall-of-fame-highlights-section"]' }
    get titleElem() { return $('(//h2)[1]') }
    get subtitleElem() { return $('[data-testid*="Real stories of"]') }
    get storyContainers() { return $$('(//*[@data-testid="virtuoso-item-list"]//div[contains(@class,"cursor")])') }
    get firstStoryElem() { return $('(//*[@data-testid="virtuoso-item-list"]//div[contains(@class,"cursor")])[1]') }
    get storiesHeaderElem() { return $$('[data-testid=virtuoso-item-list] div[class*=cursor-pointer] > div:nth-of-type(1)') }
    get storiesGreenLabelsElem() { return $$('[data-testid=virtuoso-item-list] div[class*=cursor-pointer] > div:nth-of-type(2) > div') }
    get storiesCopyElem() { return $$('[data-testid=virtuoso-item-list] div[class*=cursor-pointer] > div:nth-of-type(2) > p') }
    get footerCopyElem() { return $(`${this.getContainerTestId()} > div > p:nth-of-type(2)`) }

    getChildElemCopyLocator(id) { return `:scope > p:nth-of-type(${id})` }
    getChildBtnLocator() { return ':scope > button' }

    getHeaderContent(name, endDate) {
        return {
            name: `${name}’s`,
            story: 'Story',
            graduated: `graduated ${dayjs.utc(endDate).format('MMM DD, YYYY')}`
        }
    }

    getGreenLabelContent(totalDebtAmount, countResolved) {
        let roundedStr = `${Math.floor(totalDebtAmount / 1000)}k+ debt resolved`
        return `${roundedStr}
${countResolved} debts resolved`
    }

    async componentIsDisplayed() {
        await this.titleElem.waitForDisplayed()
        await this.firstStoryElem.waitForDisplayed()
    }

    async validateContent() {
        await this.componentIsDisplayed()

        await this.titleElem.validateText(await this.titleContent())
        await this.subtitleElem.validateText(await this.subtitleContent())
        await this.footerCopyElem.validateText(await this.footerContent())

        let userStories = await this.storiesContent()
        let data = userStories.slice(0, 12)

        // Header elements
        this.logger.log('Verifying first six stories ')
        for (const [index, elem] of await this.storiesHeaderElem.entries()) {
            await (await elem).$(this.getChildElemCopyLocator(1)).validateText(this.getHeaderContent(data[index].name, data[index].endDate).name)
            await (await elem).$(this.getChildElemCopyLocator(2)).validateText(this.getHeaderContent(data[index].name, data[index].endDate).story)
            await (await elem).$(this.getChildElemCopyLocator(3)).validateText(this.getHeaderContent(data[index].name, data[index].endDate).graduated)
        }

        // Green labels elements
        for (const [index, elem] of await this.storiesGreenLabelsElem.entries()) {
            await elem.validateText(await this.getGreenLabelContent(data[index].totalDebtAmount, data[index].totalResolvedDebts))
        }

        // Copy elements
        for (const [index, elem] of await this.storiesCopyElem.entries()) {
            await elem.validateText(data[index].premiumDescription)
        }

        await this.footerCopyElem.validateText(await this.footerContent())
    }

    async validateCTA() {
        await this.componentIsDisplayed()
        const WallOfFameStoryModal = require('./components/story_detail_modal_component.js')
        const wallOfFameStoryModal = new WallOfFameStoryModal()

        for (const elem of await this.storyContainers) {
            const btnElem = await (await elem).$(this.getChildBtnLocator())
            await elem.moveTo()
            await btnElem.moveTo()
            await btnElem.click()
            await wallOfFameStoryModal.componentIsDisplayed()
            await wallOfFameStoryModal.closeModal()
        }

    }
}

module.exports = WallOfFameStoriesSection

