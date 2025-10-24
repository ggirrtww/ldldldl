class Notificacao {
    constructor(mensagem){
        this.mensagem = mensagem;
        this.dataEnvio = new Date();  
    }
    enviar(){
        throw new Error("Metodo enviar() deve ser implementado.");
    }
    formatarMensagem(){
        return `[${this.dataEnvio.toLocaleString()}] ${this.mensagem}`;
    }

}

class NotificacaoEmail extends Notificacao {
    contructor(mensagem, destinatario) {
        super(mensagem);
        this.destinatario = destinatario;
    }

    enviar(){
        return `📧 Email enviado para ${this.destinatario} : ${this.formatarMensagem()}`;
    }

}

class NotificacaoSMS extends Notificacao {
    constructor(mensagem, telefone) {
        super(mensagem);
        this.telefone = telefone;
    }

    enviar() {
        const msgCurta = this.mensagem.substring(0, 160);
        return `SMS enviado para ${this.telefone}: ${msgCurta}`;
    }
}

class NotificacaoPush extends Notificacao {
    constructor(mensagem, dispositivo) {
        super(mensagem);
        this.dispositivo = dispositivo;
    }

    enviar() {
        return `Push enviado para dispositivo ${this.dispositivo}: ${this.formatarMensagem()}`;
    }
}

class GerenciadorNotificacoes {
    constructor() {
        this.Notificacoes = [];
    }

    adicionar(Notificacao) {
        this.Notificacoes.push(Notificacao);
    }

    enviarTodas() {
        return this.Notificacoes.map(n =>n.enviar());
    }
}

const gerenciador = new GerenciadorNotificacoes();
gerenciador.adicionar(new NotificacaoEmail("Bem Vindo!", "user@email.com"));
gerenciador.adicionar(new NotificacaoSMS("Nova mensagem", "divice976431"));
gerenciador.adicionar(new NotificacaoPush("Nova"))