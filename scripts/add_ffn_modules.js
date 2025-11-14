/* eslint-disable no-console */
const fs = require('fs')

const ffnModules = [
    'automation-core',
    'ls-payops-automation',
    'growth-automation'
]

ffnModules.forEach(module => {
    fs.cpSync(`./${module}`, `./node_modules/@ffn/${module}`, { recursive: true }, (err) => {
        if (err) {
            console.error(err)
        }
    })

    // Delete the folder from outside node_modules
    fs.rmSync(`./${module}`, { recursive: true, force: true })
})

