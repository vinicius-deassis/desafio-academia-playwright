export class BancoPage {
    constructor(page) {
        this.page = page;
        this.access = page.getByTestId('module-card-banking').getByRole("Button");
        this.campoDeposito = page.getByLabel('Valor do depósito');
        this.btnAdicionarSaldo = page.getByRole('Button', {name:'Adicionar saldo'});
        this.msgConfirmacao = page.getByText('Saldo adicionado com sucesso');

    }
    
    async acessarBancoQA(){
        await this.access.click();
    }

    async depositarSaldo(quantidade){
        await this.campoDeposito.fill(String(quantidade))
        await this.btnAdicionarSaldo.click()
    }
}