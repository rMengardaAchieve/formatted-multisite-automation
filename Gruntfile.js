const fileList = require('./data/gcloud_files.js')
const argv = require('yargs').argv
const gcConfig = require('./config/gcloud.conf.js').cloudFunction
const allureCategoriesOrigin = './config/categories.json'
const allureCategoriesDest = './_results_/allure-raw/categories.json'

module.exports = function (grunt) {

    const gcloudExecutionArgv = [
        './node_modules/@ffn/automation-core/gcloud_executor.js',
        '--group', argv.group,
        '--test', argv.test,
        '--config', argv.config || './config/gcloud.conf.js',
        '--suite', argv.suite,
        '--upload', argv.upload || false,
        '--executeTests', argv.executeTests || true,
        '--testRunId', argv.testRunId,
        '--parallel', argv.parallel || true,
        '--testRail', argv.testRail || false,
        '--tag', argv.tag,
        '--downloadReport', argv.downloadReport || true,
        '--env', argv.env || undefined,
        '--release', argv.release || undefined,
        '--closeTestRun', argv.closeTestRun || true,
        '--milestoneId', argv.milestoneId || undefined,
        '--testRunName', argv.testRunName || undefined,
        '--device', argv.device || undefined,
        '--closeOldTestRuns', argv.closeOldTestRuns || false,
        '--testData', argv.brand || undefined,
        '--chunkSize', argv.chunkSize || 0 // 0 will follow --parallel
    ]

    grunt.initConfig({
        compress: {
            main: {
                options: {
                    archive: gcConfig.zipFile,
                    pretty: true
                },
                files: [
                    { src: fileList.files, dest: '/', flatten: true }
                ]
            }
        },

        run: {
            gcloudFunction: {
                cmd: 'node',
                args: gcloudExecutionArgv
            },
            prepareFunction: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/scripts/prepare_function.js']
            },
            uploadFunction: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/gcloud_executor.js',
                    '--upload', true,
                    '--executeTests', false,
                    '--config', './config/gcloud.conf.js']
            },
            pack: {
                cmd: 'npm',
                args: ['pack', '@ffn/automation-core']
            },
            prepareForNewPack: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/utils/google_cloud/function_updater.js',
                    '--updateStep', 'prepare']
            },
            updatePackageJson: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/utils/google_cloud/function_updater.js',
                    '--updateStep', 'updatePackage']
            },
            restorePackageJson: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/utils/google_cloud/function_updater.js',
                    '--updateStep', 'restorePackage']
            },
            downloadCloudReport: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/utils/google_cloud/report_downloader.js',
                    '--executionId', argv.executionId]
            },
            copyCustomCategories: {
                cmd: 'node',
                args: ['./node_modules/@ffn/automation-core/scripts/allure_custom_categories_getter.js',
                    '--origin', allureCategoriesOrigin,
                    '--destination', allureCategoriesDest
                ]
            },
            reporting: {
                cmd: 'node',
                args: ['./node_modules/allure-commandline/bin/allure', 'serve', '_results_/allure-raw']
            },
            deployFunction: {
                cmd: 'gcloud',
                args: [
                    'functions',
                    'deploy',
                    gcConfig.functionName,
                    '--project', 'ffnproject-66d7e7d94034',
                    '--entry-point', 'executeTest',
                    '--source', 'gs://test_bucket_wdio/' + gcConfig.zipFile,
                    '--trigger-http',
                    '--runtime', 'nodejs22',
                    '--verbosity', 'debug',
                    '--gen2',
                    '--region', 'us-central1',
                    '--service-account', 'automation-core-pipeline@ffnproject-66d7e7d94034.iam.gserviceaccount.com'
                ]
            }
        }
    })

    grunt.loadNpmTasks('grunt-contrib-compress')
    grunt.loadNpmTasks('grunt-run')

    grunt.registerTask('updateFunction', 'Zips and uploads the function', function () {
        grunt.task.run('run:prepareFunction')
        grunt.task.run('compress:main')
        grunt.task.run('run:uploadFunction')
        grunt.task.run('run:deployFunction')
    })

    grunt.registerTask('executeTests', 'Executes test/s in Google Cloud', function () {
        grunt.task.run('run:gcloudFunction')
    })

    grunt.registerTask('generateReport', 'Serves the report', function () {
        grunt.task.run('run:copyCustomCategories')
        grunt.task.run('run:reporting')
    })

    grunt.registerTask('getReportFromCloud', 'Gets the report from google cloud', function () {
        grunt.task.run('run:downloadCloudReport')
        grunt.task.run('run:copyCustomCategories')
        grunt.task.run('run:reporting')
    })
}