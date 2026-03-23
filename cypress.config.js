const { defineConfig } = require("cypress");
const webpackPreprocessor = require('@cypress/webpack-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/features/**/*.feature",
    baseUrl: 'https://driverevel.com/es/es',
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      const options = {
        webpackOptions: {
          module: {
            rules: [
              {
                test: /\.feature$/,
                use: [
                  {
                    loader: '@badeball/cypress-cucumber-preprocessor/webpack',
                    options: config,
                  },
                ],
              },
            ],
          },
        },
      }
      on('file:preprocessor', webpackPreprocessor(options));
      on("after:run", async () => {
        console.log("override after:run");
      });
      return config;
    }
  },
  env: {
    user: {
      username: "879542345",
      password: "VALID_ENVIRONMENT_PASS",
    },  
  },
  video: true,
  videosFolder: "results/videos",
  screenshotsFolder: "results/screenshots",
  reporter: 'mochawesome',
  reporterOptions: {
     reportDir: 'results/mochawesome/individual',
        quiet:  true,
        overwrite: false,
        html: false,
        json: true,
        timestamp: 'mmddyyyy_HHMMss'
  },
  defaultCommandTimeout: 10000,
  execTimeout: 10000,
  taskTimeout: 10000,
  pageLoadTimeout: 10000,
  requestTimeout: 10000,
  responseTimeout: 10000,
  chromeWebSecurity: false,
  viewportWidth: 1920,
  viewportHeight: 1080,
});
