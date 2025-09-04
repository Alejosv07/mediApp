import { User } from "./user";
import { Menu } from "./menu";
export class Role {
    idRole: number = 0;
    name: string = "";
    description: string = "";
    alUser: User[] = [];
    alMenu: Menu[] = [];

}
