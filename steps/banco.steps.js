import { Given,Then,When } from "../support/bdd";
import { expect } from "@playwright/test";
import { BancoPage } from "../pages/BancoPage.js"
import { LoginPage } from "../pages/LoginPage";

Given('faço o login com o meu usuário no .env', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.fazerLogin(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
});

Given('que acesso a aba Banco QA', async ({page}) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.acessarBancoQA();
});

When('realizo um depósito de {int}', async ({page}, quantidade) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.depositarSaldo(quantidade);
});

Then('recebo a mensagem de confirmação do depósito', async ({page}) => {
  const bancoPage = new BancoPage(page);
  await expect(bancoPage.msgConfirmacao).toBeVisible();
});

