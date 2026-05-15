import ProdutosPage from "../../pages/ProdutosPage";
import CarrinhoPage from "../../pages/CarrinhoPage";

describe("US-0001 - Adicionar item ao carrinho", () => {
  beforeEach(() => {
    cy.fixture("usuarios").then((usuarios) => {
      cy.login(
        usuarios.usuarioValido.username,
        usuarios.usuarioValido.password
      );
    });
  });

  it("Deve adicionar 3 produtos diferentes ao carrinho com sucesso", () => {
    cy.fixture("produtos").then((massaProdutos) => {
      const produtos = massaProdutos.produtosCarrinho;

      produtos.forEach((produto) => {
        ProdutosPage.adicionarProdutoAoCarrinho(produto);
      });

      ProdutosPage.validarQuantidadeCarrinho(produtos.length);
      ProdutosPage.acessarCarrinho();

      CarrinhoPage.validarPaginaCarrinho();
      CarrinhoPage.validarQuantidadeItens(produtos.length);

      produtos.forEach((produto) => {
        CarrinhoPage.validarProdutoNoCarrinho(produto);
      });
    });
  });
});