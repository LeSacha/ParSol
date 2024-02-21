import { fakerOutings } from "../../Pages/Outings/fakerOutings";

export async function getOutings() {
    try {
        const response = fakerOutings;     
        return response;
    } catch (error) {
        console.log(error);
    }
}


export async function getOutingsById(id: string) {
    try {
        const response = fakerOutings.find((outing) => outing.id == id);     
       console.log(response);
       if (response) {
        return response;
       } else{
        throw Error
       }
       
        
    } catch (error) {
        console.log(error);
    }
}