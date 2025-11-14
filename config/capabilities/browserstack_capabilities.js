const argv = require('yargs').argv

module.exports = {

    getBSStackDesktopOptions: function ({ os = 'OS X', osVersion = 'Ventura', browserVersion = 'latest', resolution = '1600x1200' }) {
        return {
            'os': os,
            'osVersion': osVersion,
            'browserVersion': browserVersion,
            'resolution': resolution,
            'projectName': argv.projectName || 'WDIO Automation',
            'buildName': argv.buildId || 'Default',
            'networkLogs': true,
            'consoleLogs': 'errors'
        }
    },

    getBSStackMobileOptions({ deviceName, osVersion, appiumVersion = '1.22.0' }) {
        return {
            'deviceName': deviceName,
            'realMobile': 'true',
            'osVersion': osVersion,
            'acceptInsecureCerts': true,
            'idleTimeout': 300,
            'appiumVersion': appiumVersion,
            'projectName': argv.projectName || 'WDIO Automation',
            'buildName': argv.buildId || 'Default',
            'networkLogs': true,
            'consoleLogs': 'errors'
        }
    },

    supportedCapabilities() {
        return {
            iOS: {
                'browserName': 'iPhone',
                'bstack:options': this.getBSStackMobileOptions({
                    deviceName: 'iPhone 15 Pro',
                    osVersion: '17'
                })
            },
            android: {
                'browserName': 'Android',
                'bstack:options': this.getBSStackMobileOptions({
                    deviceName: 'Samsung Galaxy S23 Ultra',
                    osVersion: '13.0'
                })
            },
            iPhone14Pro: {
                'browserName': 'iPhone',
                'bstack:options': this.getBSStackMobileOptions({
                    deviceName: 'iPhone 14 Pro',
                    osVersion: '16'
                })
            },
            iphoneSafari16: {
                'browserName': 'iPhone',
                'bstack:options': this.getBSStackMobileOptions({
                    deviceName: 'iPhone 14 Pro',
                    osVersion: '16'
                })
            },
            iphoneSafari17: {
                'browserName': 'iPhone',
                'bstack:options': this.getBSStackMobileOptions({
                    osVersion: '17'
                })
            },
            macSafari16: {
                'browserName': 'safari',
                'bstack:options': this.getBSStackDesktopOptions({
                    osVersion: 'Ventura',
                    browserVersion: '16'
                })
            },
            macSafari17: {
                'browserName': 'safari',
                'bstack:options': this.getBSStackDesktopOptions({
                    osVersion: 'Sonoma',
                    browserVersion: '17'
                })
            },
            w10Edge: {
                'browserName': 'Edge',
                'bstack:options': this.getBSStackDesktopOptions({
                    os: 'Windows',
                    osVersion: '10',
                    resolution: '1920x1080'
                })
            },
            w11Edge: {
                'browserName': 'Edge',
                'bstack:options': this.getBSStackDesktopOptions({
                    os: 'Windows',
                    osVersion: '11',
                    resolution: '1920x1080'
                })
            },
            w10Chrome: {
                'browserName': 'Chrome',
                'bstack:options': this.getBSStackDesktopOptions({
                    os: 'Windows',
                    osVersion: '10'
                })
            },
            w11Chrome: {
                'browserName': 'Chrome',
                'bstack:options': this.getBSStackDesktopOptions({
                    os: 'Windows',
                    osVersion: '11'
                })
            },
            samsungS23Ultra: {
                'browserName': 'Android',
                'bstack:options': this.getBSStackMobileOptions({
                    deviceName: 'Samsung Galaxy S23 Ultra',
                    osVersion: '13.0'
                })
            },
            safari: {
                'browserName': 'safari',
                'bstack:options': this.getBSStackDesktopOptions({
                    osVersion: 'Ventura',
                    browserVersion: '16.3'
                })
            }
        }
    }
}