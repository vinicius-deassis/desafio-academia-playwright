# language pt
@desafio
Funcionalidade: Transações na aba Banco QA na plataforma Testa Aí QA
    Como QA
    Quero testar a aba Banco QA
    Para validar as regras de Transações

    Contexto: 
        Dado faço o login com o meu usuário no .env 

    Cenário: Depositar quantia na conta logada
        Dado acesso a aba Banco QA 
        Quando digito 100 na entrada do valor do depósito
        E clico em "Adicionar saldo"
        Então recebo a mensagem "Saldo adicionado com sucesso."
        E a quantia do meu saldo é acrescida.