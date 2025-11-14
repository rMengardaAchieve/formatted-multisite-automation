/**
 * @author drodriguezFDR
 */

const fontFamilyMain = '__ultramarine_6f79cd, __ultramarine_fallback_6f79cd'
const fontFamilyNotoSans = '"noto sans", ultramarine, "dm sans"'
const weight = {
    bold: '700',
    medium: '500',
    regular: '400',
}

module.exports = {
    globalTypo: {
        display: {
            xlargeBold: { 'font-size': '48px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            xlargeMd: { 'font-size': '48px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            xlargeRg: { 'font-size': '48px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            largeBold: { 'font-size': '36px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            largeMd: { 'font-size': '36px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            largeRg: { 'font-size': '36px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            mediumBold: { 'font-size': '28px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            mediumMd: { 'font-size': '28px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            mediumRg: { 'font-size': '28px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            smallBold: { 'font-size': '20px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            smallMd: { 'font-size': '20px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            smallRg: { 'font-size': '20px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            xsmallBold: { 'font-size': '16px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            xsmallMd: { 'font-size': '16px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            xsmallRg: { 'font-size': '16px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
        },
        heading: {
            xlargeBold: { 'font-size': '40px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            xlargeMd: { 'font-size': '40px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            xlargeRg: { 'font-size': '40px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            largeBold: { 'font-size': '32px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            largeMd: { 'font-size': '32px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            largeRg: { 'font-size': '32px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            mediumBold: { 'font-size': '24px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            mediumMd: { 'font-size': '24px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            mediumRg: { 'font-size': '24px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            smallBold: { 'font-size': '18px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            smallMd: { 'font-size': '18px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            smallRg: { 'font-size': '18px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
        },
        label: {
            largeBold: { 'font-size': '18px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            largeMd: { 'font-size': '18px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            largeRg: { 'font-size': '18px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            mediumBold: { 'font-size': '16px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            mediumMd: { 'font-size': '16px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            mediumRg: { 'font-size': '16px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            smallBold: { 'font-size': '14px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            smallMd: { 'font-size': '14px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            smallRg: { 'font-size': '14px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            overlineBold: { 'font-size': '14px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            overlineMd: { 'font-size': '14px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            overlineRg: { 'font-size': '14px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
        },
        body: {
            largeBold: { 'font-size': '18px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            largeMd: { 'font-size': '18px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            largeRg: { 'font-size': '18px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            mediumBold: { 'font-size': '16px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            mediumMd: { 'font-size': '16px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            mediumRg: { 'font-size': '16px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            smallBold: { 'font-size': '14px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            smallMd: { 'font-size': '14px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            smallRg: { 'font-size': '14px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            xsmallBold: { 'font-size': '12px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            xsmallMd: { 'font-size': '12px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            xsmallRg: { 'font-size': '12px', 'font-weight': weight.regular, 'font-family': fontFamilyMain }
        },
        link: {
            largeBold: { 'font-size': '18px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            largeMd: { 'font-size': '18px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            largeRg: { 'font-size': '18px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            mediumBold: { 'font-size': '16px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            mediumMd: { 'font-size': '16px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            mediumRg: { 'font-size': '16px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            smallBold: { 'font-size': '14px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            smallMd: { 'font-size': '14px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            smallRg: { 'font-size': '14px', 'font-weight': weight.regular, 'font-family': fontFamilyMain },
            xsmallBold: { 'font-size': '12px', 'font-weight': weight.bold, 'font-family': fontFamilyMain },
            xsmallMd: { 'font-size': '12px', 'font-weight': weight.medium, 'font-family': fontFamilyMain },
            xsmallRg: { 'font-size': '12px', 'font-weight': weight.regular, 'font-family': fontFamilyMain }
        },
    },
    colors: {
        mainBlue: '#3300ff',
        white: '#ffffff',
        ctaWhite: '#eff5ff',
        ctaTextBlue: '#154199',
        ctaTextWhite: '#f8f9fc',
        highlighBlue: '#eff5ff',
        privacyBlue: '#3854e8',
        black: '#1d252f',
        trueBlack: '#000000',
        licensesBlack: '#000000DE',
        color282828: '#282828',
        primaryHighlightBlue2: '#f5f9ff',
        labelGray: '#5c708a',
    },
    fonts: {
        main: fontFamilyMain,
        notoSans: fontFamilyNotoSans,
    },
}