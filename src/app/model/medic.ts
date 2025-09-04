import { Consult } from "./consult";
import { Specialty } from "./specialty";

export class Medic {
    idMedic: number = 0;
    specialty: Specialty = new Specialty();
    firstName: string = "";
    lastName: string = "";
    cmp: string = "";
    photoURL: string = "";
    alConsult: Consult[] = [];
}