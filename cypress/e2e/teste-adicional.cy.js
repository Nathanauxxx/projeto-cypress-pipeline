// cypress/e2e/teste-adicional.cy.jsdescribe('Teste Adicional - Verificações Básicas', () => {
  
  it('Deve verificar elementos da página', () => {
    cy.visit('https://example.com')
    
    // Verifica o título da página
    cy.title().should('eq', 'Example Domain')
    
    // Verifica se há um heading h1
    cy.get('h1').should('be.visible')
      .and('contain', 'Example Domain')
    
    // Verifica se há um link
    cy.get('a').should('exist')
  })
  it('Deve clicar em um link', () => {
    cy.visit('https://example.com')
    
    // Clica no link "More information..."
    cy.contains('More information').click()
    
    // Verifica se foi redirecionado
    cy.url().should('include', 'iana.org')
  })
})