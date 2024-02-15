import { fakerCarpooling } from "../../Pages/Carpooling/fakerCarpooling";
import { useApi } from "../../hooks/useApi";

const api = useApi();

export async function getCarpoolingAds() {
    try {
        //const { data } = await api.get("todos");
        const data = fakerCarpooling;
        return data;
    } catch (error) {
        console.log(error)
    }
}