import { Consult } from "./consult";

export class Exam {
    idExam: number = 0;
    name: string = "";
    descripcion: string = "";
    alConsult: Consult = new Consult();
}
