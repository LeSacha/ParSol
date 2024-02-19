import { fakerOutings } from "../../Pages/Outings/fakerOutings";

export async function getOutings() {
    try {
        const response = fakerOutings;     
        return response;
    } catch (error) {
        console.log(error);
    }
}