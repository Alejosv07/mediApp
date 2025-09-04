import { ConsultDetail } from "./consult-detail";
import { Exam } from "./exam";
import { Medic } from "./medic";
import { Patient } from "./patient";
import { User } from "./user";

export class Consult {
    idConsult: number = 0;
    patient: Patient = new Patient();
    user: User = new User();
    medic: Medic = new Medic();
    numConsult: String = "";
    consultDate: Date = new Date();
    alExam: Exam[] = [];
    alConsultDetail: ConsultDetail = new ConsultDetail();
}