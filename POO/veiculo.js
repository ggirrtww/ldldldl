//-Classe base para veiculos

class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.ligado = false; //-Estado Inicial
    }

    //-Método para ligar o veículo
    ligar(){
        this.ligado = true;
        console.log(`O carro ${this.marca} ${this.modelo} está ligado.`);
    }

    //-Método para desligar o veículo
    desligar(){
        this.ligado = false;
        console.log(`O carro ${this.marca} ${this.modelo} está desligado.`);
    }

    //-Método para obter informações
    getInfo() {
        return (`${this.marca} - ${this.modelo} - ${this.ano}`);
    }
}