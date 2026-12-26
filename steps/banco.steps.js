import { Given,Then,When } from "../support/bdd";


Given('faço o login com o meu usuário no .env', async ({}) => {
  // Step: Dado faço o login com o meu usuário no .env
  // From: features/banco.feature:9:9
});

Given('acesso a aba Banco QA', async ({}) => {
  // Step: Dado acesso a aba Banco QA
  // From: features/banco.feature:12:9
});

When('digito {int} na entrada do valor do depósito', async ({}, arg) => {
  // Step: Quando digito 100 na entrada do valor do depósito
  // From: features/banco.feature:13:9
});

When('clico em {string}', async ({}, arg) => {
  // Step: E clico em "Adicionar saldo"
  // From: features/banco.feature:14:9
});

Then('recebo a mensagem {string}', async ({}, arg) => {
  // Step: Então recebo a mensagem "Saldo adicionado com sucesso."
  // From: features/banco.feature:15:9
});

Then('a quantia do meu saldo é acrescida.', async ({}) => {
  // Step: E a quantia do meu saldo é acrescida.
  // From: features/banco.feature:16:9
});
