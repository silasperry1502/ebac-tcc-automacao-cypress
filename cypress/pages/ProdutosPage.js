
class ProdutosPage {
  adicionarProdutoAoCarrinho(nomeProduto) {
    cy.contains(".inventory_item", nomeProduto)
      .find("button")
      .click();
  }

  validarQuantidadeCarrinho(quantidade) {
    cy.get(".shopping_cart_badge")
      .should("be.visible")
      .and("have.text", quantidade.toString());
  }

  acessarCarrinho() {
    cy.get(".shopping_cart_link").click();
  }
}

export default new ProdutosPage();
