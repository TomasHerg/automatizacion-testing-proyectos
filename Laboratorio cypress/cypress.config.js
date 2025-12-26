const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://cs.uns.edu.ar/~mll/temp/testing/examen',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
