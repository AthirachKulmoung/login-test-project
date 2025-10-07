describe("Enterprise Login System", () => {
  const baseUrl = "https://staging.example.com/login";

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it("TC01: Login with valid credentials", () => {
    cy.get('[data-cy="username"]').type("valid_user");
    cy.get('[data-cy="password"]').type("correct_password");
    cy.get('[data-cy="login-button"]').click();
    cy.url().should("include", "/dashboard");
  });

  it("TC02: Login with invalid password", () => {
    cy.get('[data-cy="username"]').type("valid_user");
    cy.get('[data-cy="password"]').type("wrong_password");
    cy.get('[data-cy="login-button"]').click();
    cy.contains("Invalid credentials").should("be.visible");
  });

  it("TC03: Empty username/password", () => {
    cy.get('[data-cy="login-button"]').click();
    cy.contains("Please fill in all fields").should("be.visible");
  });

  it("TC05: Remember Me works correctly", () => {
    cy.get('[data-cy="username"]').type("valid_user");
    cy.get('[data-cy="password"]').type("correct_password");
    cy.get('[data-cy="remember-me"]').check();
    cy.get('[data-cy="login-button"]').click();
    cy.reload();
    cy.url().should("include", "/dashboard");
  });
});
