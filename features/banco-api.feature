# language: pt
@desafio
Funcionalidade: Transações na aba Banco QA pela API da plataforma Testa Aí QA 
    Como QA
    Quero testar a API do Banco QA
    Para validar as regras de Transações de forma rápida

    Contexto: 
        Dado realizei o login pela API com o usuário do .env

      Cenário: Depositar na conta pela API com sucesso
        Quando deposito 100 na conta
        Entao a API responde com o status 201
        E a resposta traz a mensagem "Saldo adicionado com sucesso."