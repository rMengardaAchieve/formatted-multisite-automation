/**
* @author mhuang
* @date 01-25-2023
*/

const contentful = require('../../../utils/contentful.js')

class ESStoryBlocksPage {
    async storyBlocksContent() { return await contentful.getEntryText('6kzHt4Bk6tEo8r1h0Wrxaj') }
    get storyBlocksContainer() { return $('[data-testid="StoryBlocksAuthor_section"]') }

    get eyebrow() { return $$('[data-testid="story-blocks-item-author-name"]') }
    get title() { return $$('[data-testid="story-blocks-item-title"') }
    get storyBlock() { return $$('[data-testid="story-blocks-item-content"]') }
    get getStoryBlockParagraph() { return $$('[data-testid="story-blocks-item-content"] :nth-child(3)') }

    async validateContent() {
        await this.storyBlocksContainer.scrollIntoView()
        await browser.pause(1500)
        const content = await this.storyBlocksContent()

        for (const [index, map] of content.entries()) {
            await this.storyBlock[index].scrollIntoView({ block: 'center' })
            await this.eyebrow[index].validateText(map.author)
            await this.title[index].validateText(map.cardTitle)
            await this.getStoryBlockParagraph[index].validateText(map.cardText)
        }
    }
}

module.exports = ESStoryBlocksPage