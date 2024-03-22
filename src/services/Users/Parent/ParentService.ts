// import { AppDataSource } from "../../../data-source";
// import { User } from "../../../entities/users/user/User";
// import { Parent } from "../../../entities/users/user/parent/Parent";
// import { UserService } from "../UserService";

// export class ParentService {
//     private parentRepository = AppDataSource.getRepository(Parent)
//     private userService = new UserService();
    
//     async create(body: any): Promise <Parent> {
//         try {
//             const user = await this.userService.create(body) as unknown as User;
//             const parent = await this.parentRepository.create(body) as unknown as Parent;
//             parent.user = user
//             await this.parentRepository.save(parent);
//             return parent;
//         } catch (error) {
//             throw new Error ('erreur création association')
//         }
//     }

// }