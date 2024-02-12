import { useApi } from "../../hooks/useApi";

const api = useApi();

// La meilleure version avec le useApi
export async function getTodos() {
    try {
        const { data } = await api.get("todos");
        return data;
    } catch (error) {
        console.log(error)
    }
}