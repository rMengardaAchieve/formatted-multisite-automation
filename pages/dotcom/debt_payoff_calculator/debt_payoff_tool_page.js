/**
 * @author mhuang
 * @date 01-10-2024
*/
const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful')
const { formatValueToStringCurrency } = require('../../../utils/utils.js')
const { requestDatApi, parseResponseData } = require('../../../utils/apis/dotcom/dat-api.js')
class DebtPayoffTool extends BasePage {

    // Contentful Data
    async getTitleContent() { return await contentful.getEntryText('3GINtfBuHeZFQfiavDvl4d') }
    async getDatConfig() { return await contentful.getEntryText('5NlCHI8gqG2cvI8ZxLRJWo') }

    // DAT Container
    get datContainer() { return $('[data-testid="DebtAssessmentSection_section"]') }

    // Title Component
    get title() { return $('[data-testid="title-divider-title"]') }

    // DAT Select Component
    get datSubtitle() { return $('[data-testid="dat-subtitle"]') }
    get datSelectField() { return $('[data-testid="dat-select-field"]') }
    get datSelectFieldText() { return $('[data-testid="dat-select-field"] span') }
    get datSelectListBox() { return $('ul[role="listbox"]') }
    get datSelectListBoxItems() { return $$('ul[role="listbox"] > li') }

    // DAT Table Component
    get tableSecondColumnLabel() { return $('[data-testid="second-column-label"]') }

    get tableFirstRowLabel() { return $('[data-testid="first-row-label-one"]') }
    get tableFirstRowAchieveValue() { return $('[data-testid="first-row-label-two"]') }
    get tableFirstRowCurrentValue() { return $('[data-testid="first-row-label-three"]') }

    get tableSecondRowLabel() { return $('[data-testid="second-row-label-one"]') }

    get tableThirdRowLabel() { return $('[data-testid="third-row-label-one"]') }
    get tableThirdRowAchieveValue() { return $('[data-testid="third-row-label-two"]') }
    get tableThirdRowCurrentValue() { return $('[data-testid="third-row-label-three"]') }

    // DAT Button Component
    get buttonContainer() { return $('[data-testid="dat-button-container"]') }
    get button() { return $('[data-testid="dat-cta-button"]') }
    get buttonText() { return $('[data-testid="dat-cta-button"] > span') }

    // DAT Don't Wait Component
    get datWaitTitle() { return $$('[data-testid="dat-wait-title"]') }
    get datWaitParagraph() { return $$('[data-testid="dat-wait-paragraph"]') }
    get datWaitLink() { return $$('(//*[@data-testid="dat-wait-link"])') }

    //Methods
    async isSectionDisplayed() {
        await this.title.waitForDisplayed()
        await this.datSelectField.waitForDisplayed()
    }

    async validateContent() {
        const datConfig = await this.getDatConfig()
        const data = await requestDatApi(datConfig.defaultSelectedValue)

        await this.datContainer.waitForDisplayed()
        await this.datContainer.scrollIntoView({ block: 'center' })

        // Match with title from config until the variable name starts
        await this.title.validateText(datConfig.dynamicTitle.split('{')[0])

        // Validate select field component
        await this.datSubtitle.validateText(datConfig.subtitle)
        await this.datSelectFieldText.validateText(formatValueToStringCurrency(datConfig.defaultSelectedValue))

        // Validate table component
        await this.validateTable(data, datConfig)

        // Validate Button
        await this.buttonText.validateText(datConfig.CtaCopy)

        // Validate Don't Wait component
        await this.validateDatWait(data, datConfig)
    }

    async validateTable(data, datConfig) {
        // First column label contains Achieve logo, so no text to validate
        await this.tableSecondColumnLabel.validateText(datConfig.tableProps.firstColumnLabel)

        await this.tableFirstRowLabel.validateText(datConfig.tableProps.labelFirstRow)
        await this.tableFirstRowAchieveValue.validateText(data.achieveMonthly)
        await this.tableFirstRowCurrentValue.validateText(data.currentMonthly)

        await this.tableSecondRowLabel.validateText(datConfig.tableProps.labelSecondRow)
        // No data on time to pay on 'data'

        await this.tableThirdRowLabel.validateText(datConfig.tableProps.labelThirdRow)
        await this.tableThirdRowAchieveValue.validateText(data.achieveTotal)
        await this.tableThirdRowCurrentValue.validateText(data.currentTotal)
    }

    async getVisibleElement(elems) {
        for (const e of elems) {
            if (await e.isDisplayed()) {
                return e
            }
        }

        throw new Error(`No visible element found for selector: ${elems}`)
    }

    async validateDatWait(data, datConfig) {
        // There are two dat wait components, one is hidden. So we need to find the visible one.
        const title = await this.getVisibleElement(await this.datWaitTitle)
        await title.validateText(datConfig.datWaitProps.title)

        const paragraph = await this.getVisibleElement(await this.datWaitParagraph)
        await paragraph.validateText(data.waitMoreTotal)
        await paragraph.validateText(data.waitMoreMonthly)

        const link = await this.getVisibleElement(await this.datWaitLink)
        await link.validateText(datConfig.datWaitProps.linkText)
    }

    async validateScenarios() {
        const datConfig = await this.getDatConfig()
        const selectList = datConfig.selectItemList
        await browser.setupInterceptor()

        await (await this.datContainer).waitForDisplayed()
        await (await this.datContainer).scrollIntoView({ block: 'center' })

        // Iterate through the select list config box and validate each select list item by clicking it
        // Then validate that the api is working correctly by checking status code
        // Finally validate that the component is displayed the api response data
        for (let i = 0; i < selectList.length; i++) {
            // Open the select field box
            await this.clickWithFallback(this.datSelectField)

            // Select the item
            let item = (await this.datSelectListBoxItems)[i]
            this.logger.log(`Clicking select field item: ${await item.getAttribute('data-value')}`)
            await this.clickWithFallback(item)

            // Wait for requests and validate that api response returns 200 status
            while (await browser.hasPendingRequests()) await browser.pause(1000)
            let requests = await this.getDATRequest()
            await browser.addStep(
                'Validating request is sent and status is 200 after clicking select field item: ',
                requests[i].response.statusCode === 200
            )

            // Filter the response data and validate that the tool is displaying the data from the response
            let data = parseResponseData(requests[i].response.body)

            // Validate table
            await this.validateTable(data, datConfig)

            // Validate dat wait
            await this.validateDatWait(data, datConfig)
        }

        await browser.disableInterceptor()
    }

    async validateCTA() {
        let datConfig = await this.getDatConfig()
        await this.validateCtaButtonAndGoBack(await this.button, datConfig.CtaUrl, true)
        const link = await this.getVisibleElement(await this.datWaitLink)
        await this.validateCtaButtonAndGoBack(link, datConfig.datWaitProps.linkHref, true)
    }

    async getDATRequest() {
        return await browser.waitUntil(async function () {
            let requests = await browser.getRequests()
            return requests.filter(({ url }) => url === '/api/achieve-tools/debt-assessment')
        })
    }
}

module.exports = DebtPayoffTool