const argv = require('yargs').argv
if (argv.onKobiton == 'true') {
    require('@ffn/automation-core/execute_kobiton.js')
} else {
    const executionHandler = require('@ffn/automation-core/utils/wdio/execution_handler.js')

    executionHandler.configExecution().then(async (testRunId) => {
        if (testRunId) process.argv.push('--testRunId', '' + testRunId)
        if (process.platform === 'win32') require('@wdio/cli/bin/wdio.js')
        else {
            await import('./node_modules/.bin/wdio')
        }
    })
}