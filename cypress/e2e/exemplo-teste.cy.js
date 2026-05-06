// cypress/e2e/exemplo-teste.cy.js
describe('Teste de Exemplo - Busca no Google', () => {
  
  // Este bloco executa antes de cada teste
  beforeEach(() => {
    // Visita a página do Google
    cy.visit('https://www.google.com')
  })
  it('Deve carregar a página inicial do Google', () => {
    // Verifica se o título contém "Google"
    cy.title().should('include', 'Google')
    
    // Verifica se o logo do Google está visível
    cy.get('img[alt*="Google"]').should('be.visible')
  })
  it('Deve realizar uma busca', () => {
    // Aceita os cookies se aparecer o banner
    cy.get('body').then($body => {
      if ($body.find('button:contains("Aceitar")').length > 0) {
        cy.contains('button', 'Aceitar').click()
      }
    })
    // Digita no campo de busca
    cy.get('textarea[name="q"]').type('Cypress automation{enter}')
    
    // Aguarda os resultados carregarem
    cy.url().should('include', 'search?q=Cypress')
    
    // Verifica se há resultados
    cy.get('#search').should('be.visible')
  })
  it('Deve verificar o campo de busca está presente', () => {
    // Verifica se o campo de busca existe e está visível
    cy.get('textarea[name="q"]').should('exist').and('be.visible')
  })
})