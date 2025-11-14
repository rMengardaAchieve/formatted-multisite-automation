/**
 * @author mhuang
 * @date 08/09/23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const contentful = require('../../../../utils/contentful')
const { formatValueToStringCurrency } = require('../../../../utils/utils')
const BasePage = require('../../dotcom_base_page')
const { ONE_SEC } = require('../../../../data/constants/time')
class DTITool extends BasePage {
    constructor() {
        super()
        this.DTI_CONFIG = contentful.getEntryText('L5ZtDFn0JOQFegKwba8gm')
    }

    get toolTipIcons() { return $$('[class*=Layout_max-width-container] span:has( > svg[fill="none"])') }
    get toolTipModal() { return $('div[class*="MuiTooltip-tooltip"]') }
    get toolTipModalCloseButton() { return $('div[class*="MuiTooltip-tooltip"] svg') }

    get dtiTitle() { return $('[data-testid="dti-title"]') }
    get dtiSubTitle() { return $('[data-testid="dti-subtitle"]') }

    get dtiSlider() { return $$('[data-testid="dti-slider"] [class*="MuiSlider-thumb"]') }
    get dtiManualInputs() { return $$('input[type="text"]') }
    get dtiSliderInput() { return $$('[data-testid="dti-slider"] input') }
    get dtiSliderValue() { return $$('[data-testid="dti-slider-value"]') }
    get dtiSliderContainer() { return $('[data-testid="dti-slider-container"]') }
    get dtiSliderContainerTextElements() { return $$('[data-testid="dti-slider-container"] p[class*="MuiTypography-displayXS30"]') }

    get dtiResultContainer() { return $('[data-testid="dti-result-container]') }

    get dtiGraphicRatioContainer() { return $('[data-testid="dti-ratio-container"]') }
    get dtiGraphicPercentage() { return $('[data-testid="dti-graphic-percent"]') }
    get dtiGraphicExpense() { return $('[data-testid="dti-graphic-expense"]') }
    get dtiGraphicRemaining() { return $('[data-testid="dti-graphic-remaining"]') }
    get dtiGraphicFullBar() { return $('svg[vector-effect="non-scaling-stroke"]') }
    get dtiGraphicExpenseBar() { return $('rect[fill="#CB000E"]') }
    get dtiGraphicBarExpense() { return ($$('g[class="rect"] > rect'))[0] }
    get dtiGraphicBarRemaining() { return ($$('g[class="rect"] > rect'))[1] }
    get dtiRatioCTA() { return $('[data-testid="dti-ratio-cta"]') }
    get dtiRatioCTAText() { return $('[data-testid="dti-ratio-cta"] > *') }

    get dtiBodyContainer() { return $('[data-testid="dti-body-container"]') }
    get dtiHighlightSummary() { return $('[data-testid="dti-summary-output"] span span') }
    get dtiHighlightDetail() { return $('[data-testid="dti-summary-output"] span div') }
    get dtiBodyText() { return $('[data-testid="dti-body-text"]') }

    get dtiNextStepsContainer() { return $('[data-testid="dti-next-steps-container"]') }
    get dtiNextStepsCTA() { return $(':has( > [data-testid="dti-next-steps-cta"])') }
    get dtiNextStepsText() { return $('[data-testid="dti-next-steps-cta"]') }

    get dtiSituationContainer() { return $('[data-testid="dti-situation-container"]') }
    get dtiSituationModalButton() { return $('[data-testid="dti-situation-container"] button') }
    get dtiSituationModalBox() { return $('div[role="dialog"]') }
    get dtiSituationModalGotItButton() { return $('div[role="dialog"] button[class*="MuiButton-contained"]') }
    get dtiSituationModalExitButton() { return $('div[role="dialog"] button[class*="MuiIcon"]') }

    get productCards() { return $$('[data-testid*="home-product-cards-section-card-title"]') }

    get submitButton() { return $('[data-testid="dti-slider-cta"]') }

    async getDTISliderContainerText() {
        let dtiConfig = await this.DTI_CONFIG
        return [
            'Monthly gross income (estimated)',
            formatValueToStringCurrency(dtiConfig.minIncomeValue),
            formatValueToStringCurrency(dtiConfig.maxIncomeValue),
            'Monthly debt & expenses (estimated)',
            formatValueToStringCurrency(dtiConfig.minExpensesValue),
            formatValueToStringCurrency(dtiConfig.maxExpensesValue),
            'Credit card balance (estimated)',
            formatValueToStringCurrency(dtiConfig.minTotalValue),
            formatValueToStringCurrency(dtiConfig.maxTotalValue),
        ]
    }

    get dtiManualContainerText() {
        return [
            'Monthly gross income (estimated)',
            'Monthly debt expenses (estimated)',
            'Credit card balance (estimated)',
        ]
    }

    get productRankMapping() {
        return (
            {
                APL: 'Personal(ized) loans',
                AHL: 'Built for homeowners',
                ADR: 'Resolve your debt',
            }
        )
    }

    get scenariosMapping() {
        return (
            {
                MAXIMUM: {
                    income: 10000,
                    expense: 10000,
                    manualIncome: 3000,
                },
                HIGH: {
                    income: 9000,
                    expense: 4000,
                    manualIncome: 6900,
                },
                MEDIUM: {
                    income: 16000,
                    expense: 6000,
                    manualIncome: 7000,
                },
                LOW: {
                    income: 6000,
                    expense: 1000,
                    manualIncome: 9000,
                }
            }
        )
    }

    async validateContent() {
        let dtiConfig = await this.DTI_CONFIG, dtiSliderTextElements = await this.dtiSliderContainerTextElements, dtiSliderTextElementsContent

        await this.dtiTitle.validateText(dtiConfig.title)

        if (dtiConfig.subtitle != '') {
            await this.dtiSubTitle.validateText(dtiConfig.subtitle)
        }

        dtiSliderTextElementsContent = dtiConfig.manualInputIncome ? this.dtiManualContainerText : await this.getDTISliderContainerText()

        for (let i = 0; i < dtiSliderTextElements.length; i++) {
            if (await dtiSliderTextElements[i].isDisplayed()) {
                await dtiSliderTextElements[i].validateText(dtiSliderTextElementsContent[i])
            }
        }

        if (dtiConfig.visualizerShowPercentage) {
            await this.dtiGraphicPercentage.validateText(dtiConfig.defaultResponse.dti.ratio + '%')
        }

        if (dtiConfig.visualizerShowBar) {
            await this.dtiGraphicExpense.validateText(formatValueToStringCurrency(dtiConfig.initialExpensesValue))
            await this.dtiGraphicRemaining.validateText(formatValueToStringCurrency(dtiConfig.defaultResponse.dti.monthly_income_remaining))
        }

        if (dtiConfig.visualizerShowCta) {
            await this.dtiRatioCTAText.validateText(dtiConfig.dtiGraphVisualizer.linkText)
        }

        let scenariosArr = dtiConfig.scenariosMapping[dtiConfig.defaultResponse.dti.ratio_assessment].scenario.list.map((obj) => obj.detail)
        if (dtiConfig.scenarioText) {
            await expect(await this.dtiBodyText).toHaveTextContaining(scenariosArr)
        }

        await this.dtiHighlightSummary.validateText(
            dtiConfig.scenariosMapping[dtiConfig.defaultResponse.dti.ratio_assessment].highlight.summary
        )
        await this.dtiHighlightDetail.validateText(
            dtiConfig.scenariosMapping[dtiConfig.defaultResponse.dti.ratio_assessment].highlight.detail
        )
    }

    async validateScenarios() {
        let dtiConfig = await this.DTI_CONFIG
        await (await this.dtiSliderContainer).scrollIntoView()
        // scroll up so that the floating header won't cover the fields
        // eslint-disable-next-line no-undef
        await browser.execute(() => window.scrollBy(0, -150))
        let dtiManualIncomeInput, dtiSliderIncome, dtiSliderIncomeInput, dtiSliderExpenses, dtiSliderExpensesInput

        if (dtiConfig.manualInputIncome) {
            dtiManualIncomeInput = await this.dtiManualInputs[0]
            // dtiManualExpensesInput = await this.dtiManualInputs[1]
        } else {
            dtiSliderIncome = await this.dtiSlider[0]
            dtiSliderIncomeInput = await this.dtiSliderInput[0]
            dtiSliderExpenses = await this.dtiSlider[1]
            dtiSliderExpensesInput = await this.dtiSliderInput[1]
        }

        let qaScenarioMapping = this.scenariosMapping, qaScenariosKeys = Object.keys(this.scenariosMapping)

        logger.log('\n')
        await browser.setupInterceptor()
        for (let i = 0; i < qaScenariosKeys.length; i++) {
            let scenario = qaScenariosKeys[i], scenarioIncome = dtiConfig.manualInputIncome ? qaScenarioMapping[qaScenariosKeys[i]].manualIncome : qaScenarioMapping[qaScenariosKeys[i]].income, scenarioExpense = qaScenarioMapping[qaScenariosKeys[i]].expense

            if (dtiConfig.manualInputIncome) {
                // Input values into manual input field
                await this.clearInputValue(dtiManualIncomeInput)
                await dtiManualIncomeInput.addValue(scenarioIncome)
                await browser.keys(['Enter'])
                // Wait for page to regain focus
                await browser.pause(ONE_SEC)
            } else {
                // Move sliders to correct values based on scenario
                logger.log('=============================================================')
                logger.log(`Manipulating Sliders to ${scenario} case with income of ${scenarioIncome} and expense of ${scenarioExpense}`)
                await this.manipulateSlider(dtiSliderIncome, dtiSliderIncomeInput, scenarioIncome)
                await this.manipulateSlider(dtiSliderExpenses, dtiSliderExpensesInput, scenarioExpense)
            }

            if (dtiConfig.manualSubmit) await (await this.submitButton).click()

            while (await browser.hasPendingRequests()) await browser.pause(1000)

            let requests = await this.getDTIRequest()
            // Validate dti post request returns correct response based on scenario
            await browser.addStep(
                `Verifying HTTP request returned 200 status code for ${scenario} case`,
                requests[i].response.statusCode === 200
            )
            await browser.addStep(
                `Verifying HTTP request returned correct response for ${scenario} case`,
                requests[i].response.body.dti.ratio_assessment === scenario
            )

            // Validate visualizer bar is correct based on scenario
            if (dtiConfig.visualizerShowBar) {
                let graphicExpenseBarWidth = parseInt((await (await this.dtiGraphicFullBar).getAttribute('width')))
                await this.dtiGraphicPercentage.validateText(`${requests[i].response.body.dti.ratio}%`)
                let newGraphicExpenseBarWidth = parseInt(await (await this.dtiGraphicExpenseBar).getAttribute('width'))
                await browser.addStep(
                    `Verifying new expense bar width ${newGraphicExpenseBarWidth} on graph is decreasing as current ${scenario} is going from MAXIMUM to LOW`,
                    newGraphicExpenseBarWidth < graphicExpenseBarWidth
                )
                graphicExpenseBarWidth = newGraphicExpenseBarWidth

                // Validate visualizer graph section is correct based on scenario
                await this.dtiGraphicExpense.validateText(formatValueToStringCurrency(scenarioExpense))
                await this.dtiGraphicRemaining.validateText(
                    formatValueToStringCurrency(requests[i].response.body.dti.monthly_income_remaining)
                )

                // Validate visualizer body section is correct based on scenario
                let scenariosArr = dtiConfig.scenariosMapping[scenario].scenario.list.map((obj) => obj.detail)
                await browser.addStep(
                    `Verifying DTI body has the correct text for ${scenario} case containing: \n[${scenariosArr}]`,
                    await expect(await this.dtiBodyText).toHaveTextContaining(scenariosArr)
                )
            }

            await this.dtiHighlightSummary.validateText(dtiConfig.scenariosMapping[scenario].highlight.summary)
            await this.dtiHighlightDetail.validateText(dtiConfig.scenariosMapping[scenario].highlight.detail)
            // TODO: Add next steps after test-ids added

            // TODO: Add credit situation after test-ids added

            // Validate Product Cards have the correct ranking and the correct text based on scenario
            for (const rank of requests[i].response.body.product_rank) {
                await this.productCards[rank.rank - 1].validateText(this.productRankMapping[rank.product]) // Subtract 1 because response returns rank as 1-based
            }
            await browser.pause(500) // Ensure there is no API calls and page is ready to do another scenario
            logger.log('=============================================================\n')
        }
        await browser.disableInterceptor()
    }

    async validateToolTips() {
        let dtiConfig = await this.DTI_CONFIG

        for (const tooltip of await this.toolTipIcons) {
            await tooltip.scrollIntoView({ block: 'center' })
            await tooltip.click()
            if (await (await this.toolTipModal).isExisting()) {
                await (await this.toolTipModal).scrollIntoView({ block: 'center' })
                await browser.addStep(
                    'Verifying tooltip modal pops up after clicking icon',
                    await ((await this.toolTipModal).isDisplayedInViewport())
                )
                await (await this.toolTipModalCloseButton).click()
                await browser.waitUntil(async () => {
                    return !(await (await this.toolTipModal).isDisplayedInViewport())
                })
                await browser.addStep(
                    'Verifying tooltip modal is not existing after clicking close button',
                    (!(await ((await this.toolTipModal).isDisplayedInViewport())))
                )
            }
        }

        if (dtiConfig.showSituation) {
            await (await this.dtiSituationModalButton).click()
            await browser.addStep(
                'Verifying DTI Situation Modal pops up after clicking button',
                await (await this.dtiSituationModalBox).isDisplayedInViewport()
            )
            await (await this.dtiSituationModalGotItButton).click()
            await browser.waitUntil(async () => {
                return !(await (await this.dtiSituationModalBox).isDisplayedInViewport())
            })
            await browser.addStep(
                'Verifying DTI Situation Modal is not existing after clicking close button',
                !await (await this.dtiSituationModalBox).isDisplayedInViewport()
            )
        }

    }

    async validateCTA() {
        let dtiConfig = await this.DTI_CONFIG
        if (dtiConfig.visualizerShowCta) {
            await (await this.dtiRatioCTA).scrollIntoView({ block: 'center' })
            await this.validateCtaButtonAndGoBack(
                await this.dtiRatioCTA,
                dtiConfig.scenariosMapping[dtiConfig.defaultResponse.dti.ratio_assessment].ratio.recalculate.link
            )
        }

        if (dtiConfig.nextStepsCta) {
            await (await this.dtiNextStepsCTA).scrollIntoView({ block: 'center' })
            await this.validateCtaButtonAndGoBack(
                await this.dtiNextStepsCTA,
                dtiConfig.scenariosMapping[dtiConfig.defaultResponse.dti.ratio_assessment].ratio.recalculate.link
            )
        }
    }

    async manipulateSlider(dtiSlider, dtiSliderInput, desiredValue) {
        await dtiSlider.waitForDisplayed()
        await dtiSlider.click()
        do {
            if (desiredValue > parseInt(await dtiSliderInput.getAttribute('value'))) {
                await browser.keys('ArrowRight')
            } else {
                await browser.keys('ArrowLeft')
            }
        } while (parseInt(await dtiSliderInput.getAttribute('value')) !== desiredValue)
    }

    async getDTIRequest() {
        return await browser.waitUntil(async function () {
            let requests = await browser.getRequests()
            return requests.filter(({ url }) => url === '/api/achieve-tools/dti')
        })
    }

    async clearInputValue(selector) {
        let valueLength = (await selector.getValue()).length - 2 // Subtract 2 from length as there is $ and , labels.
        await this.clickWithFallback(selector)
        for (let i = 0; i < valueLength; i++) {
            await browser.keys(['Backspace'])
        }
        await browser.keys(['Right arrow'])
        await browser.keys(['Backspace'])
    }
}

module.exports = DTITool