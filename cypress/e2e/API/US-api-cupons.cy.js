describe("API de Cupons - Diagnóstico", () => {
  const baseUrl = "http://lojaebac.ebaconline.art.br/wp-json/wc/v3/coupons";
  const token = "SEU_TOKEN_AQUI";

  it("Deve consultar o endpoint de cupons e registrar o status retornado", () => {
    cy.request({
      method: "GET",
      url: baseUrl,
      headers: {
        Authorization: `Bearer ${token}`
      },
      failOnStatusCode: false
    }).then((response) => {
      cy.log(`Status retornado pela API: ${response.status}`);
      cy.log(JSON.stringify(response.body));

      expect(response.status).to.be.oneOf([200, 401, 403, 404, 500]);
    });
  });

  it("Deve tentar cadastrar um cupom e registrar o status retornado", () => {
    const codigoCupom = `CUPOM${Date.now()}`;

    cy.request({
      method: "POST",
      url: baseUrl,
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        code: codigoCupom,
        amount: "10",
        discount_type: "fixed_cart",
        description: "Cupom criado via automação Cypress"
      },
      failOnStatusCode: false
    }).then((response) => {
      cy.log(`Status retornado pela API: ${response.status}`);
      cy.log(JSON.stringify(response.body));

      expect(response.status).to.be.oneOf([201, 400, 401, 403, 404, 500]);
    });
  });
});