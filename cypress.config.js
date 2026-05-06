// cypress.config.js
const { defineConfig } = require('cypress')
module.exports = defineConfig({
  e2e: {
    // URL base para os testes
    baseUrl: 'https://www.google.com',
    
    // Tempo máximo de espera para comandos (em ms)
    defaultCommandTimeout: 10000,
    
    // Tempo máximo para carregar uma página
    pageLoadTimeout: 30000,
    
    // Configuração de vídeo e screenshots
    video: true,
    screenshotOnRunFailure: true,
    
    // Configuração dos testes
    setupNodeEvents(on, config) {
      // implementar listeners de eventos aqui
      return config
    },
  },
})