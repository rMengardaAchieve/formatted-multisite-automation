/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/

const cssHexProperties = ['color', 'background-color']

module.exports = {

    /**
 * 
 * @param {*} element 
 * @param {Array} expectedProp 
 * @returns 
 */
    async getMultipleCSSProperties(element, expectedProp) {
        let values = {}
        for (const prop of expectedProp) {
            let result = await element.getCSSProperty(prop)
            if(Object.keys(result.parsed).length > 0 ){
                if (cssHexProperties.includes(prop)) {
                    Object.assign(values, { [prop]: result.parsed.hex })
                } else {
                    Object.assign(values, { [prop]: result.parsed.string })
                }
            }else{
                Object.assign(values, { [prop]: result.value })
            }
        }
        return values
    },
        
    async getErrorStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['color']))
    },

    async getFontStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['color', 'font-size', 'font-weight', 'font-family']))
    },

    async getBackgroundStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['background-color']))
    },

    async getBackgroundImageStyle(element) {
        return JSON.stringify(await this.getMultipleCSSProperties(element, ['background-image']))
    }
}