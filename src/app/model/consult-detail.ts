import { Consult } from "./consult";

export class ConsultDetail {
    idConsultDetail: number = 0;
    consult: Consult = new Consult();
    diagnosis: string = "";
    treatment: string = "";
}
