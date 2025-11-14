/* eslint-disable no-console */
const gcloudConfig = require('@ffn/automation-core/config/gcloud_config.js')
const parameters = require('@ffn/automation-core/utils/google_cloud/test_exector/parameters.js')
const specTaggingUtils = require('@ffn/automation-core/utils/wdio/spec_tagging_utils.js')
const testRunner = require('@ffn/automation-core/utils/google_cloud/test_exector/test_runner.js')

let spec

exports.executeTest = (req, res) => {
    spec = parameters.getParameterValue(req, gcloudConfig, parameters.field.spec)
    parameters.getParameterValue(req, gcloudConfig, parameters.field.env)
    parameters.getParameterValue(req, gcloudConfig, parameters.field.executionId)
    parameters.getParameterValue(req, gcloudConfig, parameters.field.testRunId)
    parameters.getParameterValue(req, gcloudConfig, parameters.field.device)
    parameters.getParameterValue(req, gcloudConfig, parameters.field.testData)
    const tags = parameters.getParameterValue(req, gcloudConfig, parameters.field.tag) || parameters.getParameterValue(req, gcloudConfig, parameters.field.tags)

    function complete(msg) {
        console.log('Completing execution...')
        try {
            if (!msg) msg = 'Test completed!'
            res.send(msg)
        } catch (e) {
            console.log('Execution completed already')
        }
    }

    try {
        testRunner.deleteTMP()
    } catch (e) {
        // Error deleting TMP folder
    }

    if (tags) {
        complete(specTaggingUtils.getMultiTagTests(tags))
    } else {
        // This is needed to avoid the process ends before the test completes
        process.env.JEST_WORKER_ID = true
        testRunner.execute(spec, gcloudConfig, {}).then((res) => {
            if (res && res.includes(testRunner.testNotExistingError)) complete(res)
            else {
                testRunner.uploadReport().then(() => {
                    console.log('Report Uploaded')
                    try {
                        testRunner.deleteTMP()
                        console.log('TMP DELETED')
                        complete('Execution finished! Test ' + res)
                    } catch (e) {
                        complete('Execution finished! Test ' + res)
                    }
                })
            }
        })
    }
}