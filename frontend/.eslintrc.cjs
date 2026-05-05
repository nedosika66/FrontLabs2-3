module.exports = {
    root: true,
    env: {
        browser: true,
        es2022: true,
    },
    extends: [
        'airbnb',
        'airbnb/hooks',
        'plugin:react/jsx-runtime',
    ],
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
    },
    settings: {
        react: {
            version: 'detect',
        },
        'import/resolver': {
            node: {
                extensions: ['.js', '.jsx'],
            },
        },
    },
    rules: {
        indent: ['error', 4, { SwitchCase: 1 }],
        'react/jsx-indent': ['error', 4],
        'react/jsx-indent-props': ['error', 4],
        'react/function-component-definition': ['error', {
            namedComponents: 'arrow-function',
            unnamedComponents: 'arrow-function',
        }],
        'react/prop-types': 'off',
        'no-console': 'error',
        'import/prefer-default-export': 'off',
        'import/extensions': ['error', 'ignorePackages', {
            js: 'never',
            jsx: 'never',
        }],
    },
    overrides: [
        {
            files: ['vite.config.js'],
            rules: {
                'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
                'import/no-unresolved': 'off',
            },
        },
    ],
};
