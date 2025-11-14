/**
* @author mhuang
* @date 10-05-2023
*/

const DotcomBasePage = require('../dotcom_base_page')

class SharedTestimonialsCarouselV2 extends DotcomBasePage {
    get componentName() { return 'SharedTestimonialsCarouselV2' }

    // Selectors
    get testimonialsCopyContainer() { return $$('[data-testid="testimonial-copy-container"]') }
    async testimonialsCopyByContainerIndex(index) { return (await this.testimonialsCopyContainer)[index].$$('p') }
    async videoDialogButtonTextByIndex(index) { return await $$('[data-testid="video-dialog-button"]')[index].$('span:nth-child(1)') }
    async videoDialogButtonByIndex(index) { return await $$('[data-testid="video-dialog-button"]')[index] }
    get videoDialogButtons() { return $$('[data-testid="video-dialog-button"]') }
    get carouselSection() { return $('[data-testid="TestimonialCarouselV2_section"]') }
    get carouselEyebrow() { return $('[data-testid="TestimonialCarouselV2_section"] [data-testid="title-divider-eyebrow"]') }
    get carouselTitle() { return $('[data-testid="TestimonialCarouselV2_section"] [data-testid="title-divider-title"]') }
    get prevArrowBtn() { return $('[data-testid="TestimonialCarouselV2_section"] [aria-label="Display Previous item in carousel"]') }
    get nextArrowBtn() { return $('[data-testid="TestimonialCarouselV2_section"] [aria-label="Display Next item in carousel"]') }
    get dotsControlList() { return $$('[data-testid="TestimonialCarouselV2_section"] [data-testid*="dot-indicator-dot"]') }
    getSliderContainerLocator() { return '[data-testid="TestimonialCarouselV2_section"] [data-testid="carousel-items"]' }
    getSliderItemByIndex(index) { return $(`[data-testid="TestimonialCarouselV2_section"] [data-testid="carousel-items"] > div:nth-child(${index})`) }
    get sliderItems() { return $$(`${this.getSliderContainerLocator()} > div`) }
    getVideoFrame(title) { return $(`[data-testid="iframe-container"] iframe[title="${title}"]`) }
    get videoFrameExitButton() { return $('[data-testid="icon-button"]') }

    // Methods
    async isSectionDisplayed() {
        await this.carouselSection.waitForDisplayed()
        await this.sliderItems[0].waitForDisplayed()
    }

    async validateContent() {
        let testimonialsContent = await this.getTestimonialContent()
        await (await this.carouselSection).scrollIntoView({ block: 'center' })
        if (await (await this.carouselTitle).isExisting()) await this.carouselTitle.validateText(await this.getTitleContent())
        if (await (await this.carouselEyebrow).isExisting()) await this.carouselEyebrow.validateText((await this.getEyebrowContent()).toUpperCase())

        for (let i = 0; i < testimonialsContent.length; i++) {
            let element = (await this.testimonialsCopyByContainerIndex(i))[0]
            if (!(await element.isDisplayed())) {
                await (await this.nextArrowBtn).click()
                await browser.pause(300)
            }
            await element.validateText(testimonialsContent[i].message)
            if ((await this.videoDialogButtons)[i]?.isExisting()) {
                await (await this.videoDialogButtonTextByIndex(i)).validateText(testimonialsContent[i].videoDialogContent.text)
            }
        }
    }

    async validateCarousel() {
        let testimonialsContent = await this.getTestimonialContent()
        await (await this.carouselSection).scrollIntoView({ block: 'center' })
        await browser.addStep('Verifying slides and dot indicator quantity are the same', await (this.dotsControlList).length == await (this.sliderItems).length)
        await browser.addStep('Verifying slides quantity is the expected', await (this.sliderItems).length == testimonialsContent.length)

        let slideItems = await this.sliderItems
        let dotsControlList = await this.dotsControlList

        if ((await browser.getWindowSize()).width >= 768) {
            for (let i = 1; i < slideItems.length; i++) {
                await (await this.nextArrowBtn).click()
                await browser.addStep(`Verifying slide ${i} is active`, await slideItems[i].getAttribute('data-active') === 'true')
                await browser.addStep(`Verifying dot control ${i} is active`, (await dotsControlList[i].getAttribute('class')).includes('active'))
            }

            await (await this.nextArrowBtn).click()
            await browser.addStep('Verifying slide is back to first slide after reaching the end', await slideItems[0].getAttribute('data-active') === 'true')
            await browser.addStep('Verifying dot control is back to first dot after reaching the end', await (await dotsControlList[0].getAttribute('class')).includes('active'))
            await browser.addStep('Verifying carousel left control is clickable at beginning of carousel', await ((await this.prevArrowBtn).isClickable()))
        }
    }

    async validateCTA() {
        await this.isSectionDisplayed()
        let testimonialsContent = await this.getTestimonialContent()
        for (let i = 0; i < testimonialsContent.length; i++) {
            this.logger.log(`****************** TESTIMONIALS: STARTING INDEX ${i} ******************`)
            await this.carouselSection.scrollIntoView({ block: 'center' })
            let videoButton = await this.videoDialogButtonByIndex(i)
            if (!(await videoButton.isClickable())) {
                await this.nextArrowBtn.scrollIntoView({ block: 'center' })
                await this.nextArrowBtn.click()
            }
            await this.clickWithFallback(videoButton)
            await this.validateVideoCtaAndVideoFrame(await this.getVideoFrame(testimonialsContent[i].videoDialogContent.text), this.videoFrameExitButton, testimonialsContent[i].videoDialogContent.href.split('?')[0])
            await this.isSectionDisplayed()
            this.logger.log(`****************** TESTIMONIALS: END INDEX ${i} ******************`)
        }
    }
}

module.exports = SharedTestimonialsCarouselV2
