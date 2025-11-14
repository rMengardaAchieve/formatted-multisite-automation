module.exports = {
    'env': {
        'es6': true,
        'node': true
    },
    'extends': 'eslint:recommended',
    'parser': '@babel/eslint-parser',
    'parserOptions': {
        'requireConfigFile': false,
        'sourceType': 'module',
        'allowImportExportEverywhere': true,
        'ecmaVersion': 2018,
    },
    'rules': {
        'quotes': ['warn', 'single', { 'avoidEscape': true }],
        'no-inner-declarations': 'off',
        'indent': ['error', 4, { 'SwitchCase': 1 }],
        'no-var': ['error'],
        'no-console': ['warn'],
        'no-multiple-empty-lines': [1, { 'max': 1 }],
        'space-infix-ops': ['error', { 'int32Hint': false }],
        'semi': ['warn', 'never'],
        //'max-len': ['warn', { code: 140 }]
    },
    'globals': {
        'Atomics': 'readonly',
        'SharedArrayBuffer': 'readonly',
        'browser': 'writable',
        'driver': 'writable',
        '$': 'readonly',
        '$$': 'readonly',
        'describe': 'readonly',
        'beforeEach': 'readonly',
        'it': 'readonly',
        'afterEach': 'readonly',
        'document': 'readonly',
        'axe': 'readonly',
        'chrome': 'readonly',
        'before': 'readonly',
        'after': 'readonly',
        'Event': 'readonly',
        'expect': 'readonly'
    }
}
