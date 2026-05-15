class CarrinhoPage {
  validarPaginaCarrinho() {
    cy.url().should("include", "/cart.html");
  }

  validarQuantidadeItens(quantidade) {
    cy.get(".cart_item").should("have.length", quantidade);
  }

  validarProdutoNoCarrinho(nomeProduto) {
    cy.contains(nomeProduto).should("be.visible");
  }
}

export default new CarrinhoPage();
