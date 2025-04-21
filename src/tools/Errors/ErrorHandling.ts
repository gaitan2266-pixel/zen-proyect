export class ConnectionError extends Error{
    constructor(mensaje: string){
        super(mensaje);
        this.name = 'Connection Error'
    }
}

export class ValidationError extends Error{
    constructor(mensaje: string){
        super(mensaje);
        this.name = 'Validation Error'
    }
}