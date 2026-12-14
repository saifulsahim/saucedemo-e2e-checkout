const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30 * 1000,
    expect: {
        timeout: 5000,
    },
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'on',
        trace: 'retain-on-failure',
    },
});
