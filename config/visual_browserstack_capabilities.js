const argv = require('yargs').argv

module.exports = {

    getBSStackDesktopOptions: function ({os = 'OS X', osVersion = 'Catalina', browserVersion = '109.0'}) {
        return {
            'os': os,
            'osVersion': osVersion,
            'browserVersion': browserVersion,
            'resolution': '1600x1200',
            'projectName': argv.projectName || 'WDIO Automation',
            'buildName': argv.buildId || 'Default'
        }
    },

    getBSStackMobileOptions({deviceName, osVersion, appiumVersion = '1.22.3'}) {
        return {
            'deviceName':deviceName,
            'realMobile': 'true',
            'osVersion': osVersion,
            'acceptInsecureCerts': true,
            'idleTimeout': 300,
            'appiumVersion': appiumVersion,
            'projectName': argv.projectName || 'WDIO Automation',
            'buildName': argv.buildId || 'Default',
            'networkLogs': true
        }
    },

    supportedCapabilities() {
        return {
            chrome: {
                'browserName': 'chrome',
                'bstack:options':  this.getBSStackDesktopOptions({})
            },
            iPad: {
                'browserName': 'iPad',
                'bstack:options':  this.getBSStackMobileOptions({
                    deviceName: 'iPad 10th',
                    osVersion: '16'
                }) 
            },
            iPhone14Pro: {
                'browserName': 'iPhone',
                'bstack:options':  this.getBSStackMobileOptions({
                    deviceName: 'iPhone 14 Pro',
                    osVersion: '16'
                })
            },
            samsungS23Ultra: {
                'browserName': 'Android',
                'bstack:options':  this.getBSStackMobileOptions({
                    deviceName: 'Samsung Galaxy S23 Ultra',
                    osVersion: '13.0'
                }) 
            },
            safari: {
                'browserName': 'safari',
                'bstack:options':  this.getBSStackDesktopOptions({
                    osVersion: 'Mojave',
                    browserVersion: '12.0'
                })
            }
        } 
    }
}