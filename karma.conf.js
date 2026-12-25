// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
    ],
    client: {
      jasmine: {
        // you can add configuration options for Jasmine here
        // the possible options are listed at https://jasmine.github.io/api/edge/Configuration.html
        // for example, you can disable the random execution with `random: false`
        // or set a specific seed with `seed: 4321`
      },
    },
    jasmineHtmlReporter: {
      suppressAll: true // removes the duplicated traces
    },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/ng_web'),
      subdir: '.',
      reporters: [
        { type: 'html' },
        { type: 'text-summary' }
      ]
    },
    reporters: ['progress', 'kjhtml'],
    // npm test: Chrome without a window, so pop-ups and focus behave the same even when no window
    // is in front (a visible window in the background slows animations and focus). 1280x900: the
    // home banner tests need a computer-sized screen. npm run test:visible opens a normal window.
    customLaunchers: {
      ChromeHeadlessWide: {
        base: 'ChromeHeadless',
        flags: ['--window-size=1280,900'],
      },
    },
    browsers: ['ChromeHeadlessWide'],
    restartOnFileChange: true
  });
};
