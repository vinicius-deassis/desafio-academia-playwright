# language: pt
@desafio
Funcionalidade: Transações na aba Banco QA na plataforma Testa Aí QA
    Como QA
    Quero testar a aba Banco QA
    Para validar as regras de Transações

    Contexto: 
        Dado que acesso a plataforma
        E faço o login com o meu usuário no .env

    Cenário: Depositar quantia na conta logada
        Dado que acesso a aba Banco QA 
        Quando realizo um depósito de 100
        Então recebo a mensagem de confirmação do depósito