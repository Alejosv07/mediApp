import { Consult } from "./consult";

export class Patient {
    idPatint : number = 0;
    firstName: string = "";
    lastName : string = "";
    dni: string = "";
    address: string = "";
    phone: string = "";
    email: string = "";

    alConsult: Consult[] = [];
    
}
