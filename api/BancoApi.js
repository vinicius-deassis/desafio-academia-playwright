export class BancoApi{
    constructor(request){
        this.request = request;
    }

    async depositar (quantidade, token) {
        return await this.request.post('/api/banking/deposits', { 
            data: {
                amount: quantidade,
                description: "Depósito para testes"
                },
            headers: {
                Authorization: `Bearer ${token}`
                },    
            }
        )
    }
}