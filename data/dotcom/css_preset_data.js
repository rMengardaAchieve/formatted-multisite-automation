/**
 * @author drodriguezFDR
 */

const cssData = require('./css_data')

module.exports = {
    buttons: {
        whiteBgBlueColor: {
            bg: { 'background-color': cssData.colors.ctaWhite },
            btnText: {
                'color': cssData.colors.ctaTextBlue, 'font-size': '14px', 'font-weight': '700', 'font-family': cssData.fonts.main
            },
            btnTextDesktop: {
                'color': cssData.colors.ctaTextBlue, 'font-size': '18px', 'font-weight': '700', 'font-family': cssData.fonts.main
            }
        },
        blueBgWhiteColor: {
            bg: { 'background-color': cssData.colors.mainBlue },
            btnText: {
                'color': cssData.colors.white, 'font-size': '18px', 'font-weight': '700', 'font-family': cssData.fonts.main
            }
        },
        blueBgWhiteColorSmall: {
            bg: { 'background-color': cssData.colors.mainBlue },
            btnText: {
                'color': cssData.colors.ctaTextWhite, 'font-size': '14px', 'font-weight': '700', 'font-family': cssData.fonts.main
            },
            btnTextDesktop: {
                'color': cssData.colors.ctaTextWhite, 'font-size': '18px', 'font-weight': '700', 'font-family': cssData.fonts.main
            }
        }
    }
}