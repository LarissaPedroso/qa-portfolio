class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = "#user-name";
    this.password = "#password";
    this.loginButton = "#login-button";
    this.errorMessage = '[data-test="error"]';
  }

  async acessar() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async login(usuario, senha) {
    await this.page.fill(this.username, usuario);
    await this.page.fill(this.password, senha);
    await this.page.click(this.loginButton);
  }
}

module.exports = { LoginPage };
