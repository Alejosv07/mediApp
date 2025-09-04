import { Role } from "./role";
export class User {
    idUser: number = 0;
    name: string = "";
    password: string = "";
    enable: boolean = true;
    alRole: Role[] = [];
}
