/**
* @author drodriguez
* @date 10-27-2025
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')

class WallOfFameStoryModal extends BasePage {
    get componentName() { return 'FdrWallOfFameHeroComponent' }

    // element selectors
    getContainer() { return '((//div[contains(@class,"MuiDialog")]//div[contains(@class,"rounded-md")]//div)[2])' }
    get closeModalElem() { return $('[data-testid="card-story-x-icon"]') }
    get confettiIconElem() { return $('img[alt*="confetti"]') }
    get modalEyebrowElem() { return $(`${this.getContainer()}//p[1]`) }
    get modalTitleElem() { return $(`${this.getContainer()}//p[2]`) }
    get modalCopyElem() { return $(`${this.getContainer()}//p[3]`) }

    get subtitleElem() {
        return $(`${this.getContainerTestId()} [data-testid*="million"]`)
    }
    get actualClientElem() {
        return $(`${this.getContainerTestId()} [data-testid*="Actual client"]`)
    }
    get bubblesElem() { return $$('//section[@data-testid="wall-of-fame-hero-section"]/div[2]/div/p') } // To add data-testid on app code

    async componentIsDisplayed(doReverse = false) {
        await this.closeModalElem.waitForDisplayed({ reverse: doReverse })
        await this.modalTitleElem.waitForDisplayed({ reverse: doReverse })
    }

    async closeModal() {
        await this.componentIsDisplayed()
        await this.closeModalElem.click()
        await this.componentIsDisplayed(true)
    }

}

module.exports = WallOfFameStoryModal